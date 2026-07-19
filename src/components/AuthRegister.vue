<template>
  <div class="form-section animate-fade">
    <ion-input v-model="usernameInput" class="custom-input" placeholder="Nombre de usuario" type="text"></ion-input>
    <ion-input v-model="emailInput" class="custom-input" placeholder="Correo electrónico" type="email"></ion-input>
    <ion-input v-model="passwordInput" class="custom-input" placeholder="Contraseña" type="password"></ion-input>
    
    <ion-button expand="block" class="btn-secondary" shape="round" @click="registrar">
      REGISTRARSE
    </ion-button>
    <ion-button expand="block" fill="clear" class="btn-back" @click="$emit('volver')">
      Volver
    </ion-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonInput, IonButton, alertController } from '@ionic/vue';
import { supabase } from '@/supabaseClient';

const emit = defineEmits(['volver']);

const usernameInput = ref('');
const emailInput = ref('');
const passwordInput = ref('');

const mostrarAlerta = async (header: string, message: string) => {
  const alerta = await alertController.create({ header, message, buttons: ['ACEPTAR'] });
  await alerta.present();
};

const registrar = async () => {
  if (!emailInput.value || !passwordInput.value || !usernameInput.value) {
    mostrarAlerta('Campos incompletos', 'Por favor llena todos los campos.');
    return;
  }

  const { error } = await supabase.auth.signUp({
    email: emailInput.value,
    password: passwordInput.value,
    options: {
      data: {
        name: usernameInput.value, // Guardado correctamente para Supabase
      }
    }
  });

  if (error) {
    mostrarAlerta('Error al registrar', error.message);
  } else {
    mostrarAlerta('¡Registro Exitoso!', 'Tu cuenta ha sido creada correctamente. Ya puedes iniciar sesión.');
    // Limpiamos y avisamos al padre que regrese al menú
    usernameInput.value = '';
    emailInput.value = '';
    passwordInput.value = '';
    emit('volver'); 
  }
};
</script>

<style scoped>
.form-section {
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
.custom-input {
  --background: rgba(255, 243, 224, 0.08);
  --color: #ffffff;
  --placeholder-color: #bcaaa4;
  --padding-start: 20px;
  border: 1px solid rgba(255, 243, 224, 0.3);
  border-radius: 30px;
  height: 56px;
  font-size: 1rem;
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
.btn-back {
  --color: #d7ccc8;
  font-weight: 600;
  margin-top: -5px;
  transition: all 0.3s ease;
}

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .custom-input {
  --background: rgba(255, 255, 255, 0.04);
  --placeholder-color: #8d6e63;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

:global(.dark) .btn-secondary {
  --border-color: #d7ccc8;
  --color: #d7ccc8;
}

:global(.dark) .btn-back {
  --color: #a1887f;
}
</style>