<template>
  <div class="action-section animate-fade">
    <ion-button expand="block" class="btn-google" shape="round" @click="loginConGoogleNativo">
      <ion-icon slot="start" :icon="logoGoogle"></ion-icon>
      CONTINUAR CON GOOGLE
    </ion-button>

    <div class="divider">
      <span>o usa tu correo</span>
    </div>

    <ion-button expand="block" class="btn-primary" shape="round" @click="$emit('cambiarVista', 'login')">
      <ion-icon slot="start" :icon="logInOutline"></ion-icon>
      INICIAR SESIÓN
    </ion-button>
    
    <ion-button expand="block" class="btn-secondary" shape="round" @click="$emit('cambiarVista', 'registro')">
      <ion-icon slot="start" :icon="personAddOutline"></ion-icon>
      REGISTRARSE
    </ion-button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { IonButton, IonIcon, alertController } from '@ionic/vue';
import { logInOutline, personAddOutline, logoGoogle } from 'ionicons/icons';
import { supabase } from '@/supabaseClient';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';

defineEmits(['cambiarVista']);
const router = useRouter();

const mostrarAlerta = async (header: string, message: string) => {
  const alerta = await alertController.create({ header, message, buttons: ['ACEPTAR'] });
  await alerta.present();
};

const loginConGoogleNativo = async () => {
  try {
    const googleUser = await GoogleAuth.signIn();
    const idToken = googleUser.authentication.idToken;

    if (idToken) {
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: idToken,
      });

      if (error) {
        mostrarAlerta('Error de Google', error.message);
      } else {
        router.push('/scanner');
      }
    }
  } catch (error: any) {
    console.error("Error al abrir ventana de Google:", error);
  }
};
</script>

<style scoped>
.action-section {
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.animate-fade { animation: fadeIn 0.4s ease-in-out; }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- ESTILOS MODO CLARO / DEFECTO --- */
.btn-google {
  --background: #ffffff;
  --background-activated: #f0f0f0;
  --color: #424242;
  --box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  font-weight: 800;
  height: 56px;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  margin: 0;
  transition: all 0.3s ease;
}
.divider {
  display: flex;
  align-items: center;
  text-align: center;
  color: #bcaaa4;
  font-size: 0.85rem;
  margin: 5px 0;
  transition: all 0.3s ease;
}
.divider::before, .divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid rgba(255, 243, 224, 0.2);
  transition: all 0.3s ease;
}
.divider span { padding: 0 10px; }

.btn-primary {
  --background: #fff3e0;
  --background-activated: #ffe0b2;
  --color: #2e1a12;
  --box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  font-weight: 800;
  height: 56px;
  font-size: 0.95rem;
  letter-spacing: 1px;
  margin: 0;
  transition: all 0.3s ease;
}
.btn-secondary {
  --background: transparent;
  --border-color: #fff3e0;
  --border-width: 2px;
  --border-style: solid;
  --color: #fff3e0;
  font-weight: 600;
  height: 56px;
  font-size: 0.95rem;
  letter-spacing: 1px;
  margin: 0;
  transition: all 0.3s ease;
}
ion-icon { font-size: 19px; }

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .btn-google {
  --background: #eeeeee; /* Un blanco ligeramente apagado */
  --color: #121212;
  --box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
}

:global(.dark) .divider {
  color: #8d6e63;
}
:global(.dark) .divider::before, :global(.dark) .divider::after {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

:global(.dark) .btn-primary {
  --background: #d7ccc8; /* Tono arena para no deslumbrar */
  --background-activated: #bcaaa4;
  --color: #1c0f0a;
  --box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
}

:global(.dark) .btn-secondary {
  --border-color: #d7ccc8;
  --color: #d7ccc8;
}
</style>