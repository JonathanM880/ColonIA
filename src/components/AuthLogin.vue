<template>
  <div class="form-section animate-fade">
    <ion-input v-model="emailInput" class="custom-input" placeholder="Correo electrónico" type="email"></ion-input>
    <ion-input v-model="passwordInput" class="custom-input" placeholder="Contraseña" type="password"></ion-input>
    
    <ion-button expand="block" class="btn-primary" shape="round" @click="ingresar">
      INGRESAR
    </ion-button>
    <ion-button expand="block" fill="clear" class="btn-back" @click="$emit('volver')">
      Volver
    </ion-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonInput, IonButton, alertController } from '@ionic/vue';
import { supabase } from '@/supabaseClient';

defineEmits(['volver']);
const router = useRouter();

const emailInput = ref('');
const passwordInput = ref('');

const mostrarAlerta = async (header: string, message: string) => {
  const alerta = await alertController.create({ header, message, buttons: ['ACEPTAR'] });
  await alerta.present();
};

const ingresar = async () => {
  if (!emailInput.value || !passwordInput.value) {
    mostrarAlerta('Campos incompletos', 'Por favor ingresa tu correo y contraseña.');
    return;
  }
  const { error } = await supabase.auth.signInWithPassword({
    email: emailInput.value,
    password: passwordInput.value,
  });

  if (error) {
    mostrarAlerta('Error al ingresar', error.message);
  } else {
    emailInput.value = '';
    passwordInput.value = '';
    router.push('/scanner');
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

:global(.dark) .btn-primary {
  --background: #d7ccc8; /* Tono arena ligeramente más frío para mejor contraste en la oscuridad */
  --background-activated: #bcaaa4;
  --color: #1c0f0a;
  --box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
}

:global(.dark) .btn-back {
  --color: #a1887f;
}
</style>