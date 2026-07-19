<template>
  <div class="tab-content animate-fade">
    <div class="info-body">
      
      <div class="profile-header">
        <div class="avatar-container" @click="cambiarFotoPerfil">
          <div class="avatar-circle">
            <img v-if="avatarUrl" :src="avatarUrl" class="avatar-img" />
            <ion-icon v-else :icon="personOutline" class="avatar-icon"></ion-icon>
          </div>
          <div class="edit-badge">
            <ion-icon :icon="cameraOutline"></ion-icon>
          </div>
        </div>

        <h2 class="section-title">Mi Cuenta</h2>
        <p class="section-text subtitle-text">Gestiona tu información personal</p>
      </div>

      <div class="profile-card">
        
        <div class="input-group">
          <ion-label class="custom-label">Correo Electrónico</ion-label>
          <ion-input 
            v-model="userEmail" 
            class="custom-input disabled-input" 
            type="email" 
            readonly>
          </ion-input>
          <span class="helper-text">El correo no se puede cambiar por seguridad.</span>
        </div>

        <div class="input-group">
          <ion-label class="custom-label">Nombre / Nickname</ion-label>
          <ion-input 
            v-model="userName" 
            class="custom-input editable-input" 
            type="text" 
            placeholder="Escribe tu nombre">
          </ion-input>
        </div>

        <ion-button expand="block" class="btn-primary" shape="round" @click="actualizarPerfil" :disabled="cargando">
          <ion-icon slot="start" :icon="saveOutline"></ion-icon>
          {{ cargando ? 'GUARDANDO...' : 'GUARDAR CAMBIOS' }}
        </ion-button>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { IonInput, IonButton, IonIcon, IonLabel, alertController, actionSheetController } from '@ionic/vue';
import { personOutline, saveOutline, cameraOutline, imagesOutline } from 'ionicons/icons';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { supabase } from '@/supabaseClient';

const userEmail = ref('');
const userName = ref('');
const avatarUrl = ref(''); 
const cargando = ref(false);
const userId = ref(''); 

const mostrarAlerta = async (header: string, message: string) => {
  const alerta = await alertController.create({ header, message, buttons: ['ACEPTAR'] });
  await alerta.present();
};

onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (user) {
    userId.value = user.id;
    userEmail.value = user.email || '';
    userName.value = user.user_metadata?.name || user.user_metadata?.full_name || '';
    avatarUrl.value = user.user_metadata?.avatar_url || '';
  }
});

const cambiarFotoPerfil = async () => {
  const actionSheet = await actionSheetController.create({
    header: 'Cambiar foto de perfil',
    buttons: [
      {
        text: 'Tomar foto', icon: cameraOutline,
        handler: () => subirFotoSupabase(CameraSource.Camera)
      },
      {
        text: 'Elegir de la galería', icon: imagesOutline,
        handler: () => subirFotoSupabase(CameraSource.Photos)
      },
      { text: 'Cancelar', role: 'cancel' }
    ]
  });
  await actionSheet.present();
};

const subirFotoSupabase = async (source: CameraSource) => {
  try {
    cargando.value = true;

    const image = await Camera.getPhoto({
      quality: 80,
      allowEditing: true, 
      resultType: CameraResultType.Uri,
      source: source
    });

    if (image.webPath) {
      const response = await fetch(image.webPath);
      const blob = await response.blob();
      const fileName = `${userId.value}_avatar.jpeg`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, blob, {
          contentType: 'image/jpeg',
          upsert: true 
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: publicUrl }
      });

      if (updateError) throw updateError;

      avatarUrl.value = publicUrl;
      mostrarAlerta('¡Genial!', 'Tu foto de perfil se ha actualizado.');
    }
  } catch (error: any) {
    console.error("Error al subir foto:", error);
    mostrarAlerta('Error', 'No se pudo subir la foto. ' + (error.message || ''));
  } finally {
    cargando.value = false;
  }
};

const actualizarPerfil = async () => {
  if (!userName.value.trim()) {
    mostrarAlerta('Campo vacío', 'El nombre no puede estar en blanco.');
    return;
  }
  cargando.value = true;
  const { error } = await supabase.auth.updateUser({
    data: { name: userName.value }
  });
  cargando.value = false;

  if (error) {
    mostrarAlerta('Error', 'No se pudo actualizar el perfil: ' + error.message);
  } else {
    mostrarAlerta('¡Éxito!', 'Tu nombre ha sido actualizado correctamente.');
  }
};
</script>

<style scoped>
/* --- ESTILOS MODO CLARO / DEFECTO --- */
.info-body { padding: 10px 24px 50px 24px; }

.profile-header {
  display: flex; flex-direction: column; align-items: center; text-align: center; margin-bottom: 25px;
}

.avatar-container { position: relative; cursor: pointer; margin-bottom: 15px; }

.avatar-circle {
  width: 100px; height: 100px; background: #fff3e0; border-radius: 50%;
  display: flex; justify-content: center; align-items: center;
  box-shadow: 0 8px 20px rgba(78,52,46,0.15); border: 3px solid #D7CCC8;
  overflow: hidden; transition: all 0.3s ease;
}

.avatar-img { width: 100%; height: 100%; object-fit: cover; }
.avatar-icon { font-size: 4rem; color: #4E342E; transition: all 0.3s ease; }

.edit-badge {
  position: absolute; bottom: 0; right: 0;
  background: #4E342E; color: white;
  width: 32px; height: 32px; border-radius: 50%;
  display: flex; justify-content: center; align-items: center;
  border: 3px solid #FAFAFA;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}
.edit-badge ion-icon { font-size: 1.1rem; }

.section-title { color: #3E2723; font-weight: 800; font-size: 1.8rem; margin: 0 0 5px 0; transition: all 0.3s ease; }
.subtitle-text { color: #795548; font-weight: 600; margin: 0; font-size: 0.9rem; transition: all 0.3s ease; }

.profile-card {
  background: #FAFAFA; padding: 25px 20px; border-radius: 24px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #EEEEEE;
  transition: all 0.3s ease;
}

.input-group { margin-bottom: 20px; }

.custom-label {
  display: block; color: #4E342E; font-weight: 700; font-size: 0.9rem; margin-bottom: 8px; margin-left: 5px;
  transition: all 0.3s ease;
}

.custom-input {
  --padding-start: 15px; height: 50px; border-radius: 15px; font-size: 1rem;
  transition: all 0.3s ease;
}

.disabled-input {
  --background: #EFEFEF; --color: #9E9E9E; border: 1px solid #E0E0E0;
}

.editable-input {
  --background: #FFFFFF; --color: #3E2723; border: 1px solid #D7CCC8; box-shadow: inset 0 2px 5px rgba(0,0,0,0.02);
}

.helper-text {
  display: block; font-size: 0.75rem; color: #9E9E9E; margin-top: 6px; margin-left: 5px;
  transition: all 0.3s ease;
}

.btn-primary {
  --background: #4E342E; --background-activated: #3E2723; --color: #FFFFFF;
  --box-shadow: 0 8px 20px rgba(78,52,46,0.3); font-weight: 800; height: 54px; letter-spacing: 1px; margin-top: 30px;
  transition: all 0.3s ease;
}

.animate-fade { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .section-title { color: #EFEBE9; }
:global(.dark) .subtitle-text { color: #BCAAA4; }

:global(.dark) .profile-card {
  background: #1E1E1E;
  border: 1px solid #333333;
}

:global(.dark) .custom-label { color: #D7CCC8; }
:global(.dark) .helper-text { color: #757575; }

:global(.dark) .disabled-input {
  --background: #2C2C2C; --color: #757575; border: 1px solid #444444;
}

:global(.dark) .editable-input {
  --background: #2A2A2A; --color: #EFEBE9; border: 1px solid #555555;
}

:global(.dark) .btn-primary {
  --background: #D7CCC8; --background-activated: #BCAAA4; --color: #1C0F0A;
  --box-shadow: 0 8px 25px rgba(0,0,0,0.5);
}

/* Ajustes del Avatar para la noche */
:global(.dark) .avatar-circle {
  background: #2D2320;
  border: 3px solid #5D4037;
}
:global(.dark) .avatar-icon { color: #BCAAA4; }

:global(.dark) .edit-badge {
  background: #D7CCC8;
  color: #1C0F0A;
  border: 3px solid #121212; /* Borde del mismo color que el fondo global nocturno */
}
</style>