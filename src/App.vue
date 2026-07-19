<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { IonApp, IonRouterOutlet } from '@ionic/vue';
import { supabase } from '@/supabaseClient';

const router = useRouter();

onMounted(() => {
  // Escucha los cambios en el estado de autenticación
  supabase.auth.onAuthStateChange((event: any, session: any) => {
    if (session) {
      console.log("¡Usuario logueado!", session.user);
      router.push('/scanner'); // Redirige al scanner si hay sesión activa
    } else {
      console.log("No hay sesión activa.");
      router.push('/'); // Si cierra sesión, lo manda al HomePage
    }
  });
});
</script>