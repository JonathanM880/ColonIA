<template>
  <ion-popover trigger="profile-trigger" dismiss-on-select="true">
    <ion-content class="popover-content">
      <ion-list class="popover-list">
        
        <ion-item button @click="$emit('cambiarVista', 'perfil')" class="menu-item">
          <ion-icon :icon="personOutline" slot="start" class="menu-icon"></ion-icon>
          <ion-label class="menu-label">Mi Perfil</ion-label>
        </ion-item>
        
        <ion-item button @click="$emit('cambiarVista', 'catalogo')" class="menu-item">
          <ion-icon :icon="imagesOutline" slot="start" class="menu-icon"></ion-icon>
          <ion-label class="menu-label">Mis Descubrimientos</ion-label>
        </ion-item>
        
        <ion-item lines="none" button @click="$emit('cerrarSesion')" class="menu-item">
          <ion-icon :icon="logOutOutline" slot="start" class="logout-icon"></ion-icon>
          <ion-label class="logout-label">Cerrar Sesión</ion-label>
        </ion-item>

      </ion-list>
    </ion-content>
  </ion-popover>
</template>

<script setup lang="ts">
import { IonPopover, IonContent, IonList, IonItem, IonIcon, IonLabel } from '@ionic/vue';
import { personOutline, imagesOutline, logOutOutline } from 'ionicons/icons';

// Definimos los eventos que este menú le va a enviar al componente padre
defineEmits(['cambiarVista', 'cerrarSesion']);
</script>

<style scoped>
/* --- ESTILOS MODO CLARO / DEFECTO --- */
.popover-content {
  --background: #FFFFFF;
  transition: all 0.3s ease;
}
.popover-list {
  background: transparent;
  padding: 5px 0;
}
.menu-item {
  --background: transparent;
  transition: all 0.3s ease;
}

.menu-icon { color: #4E342E; transition: all 0.3s ease; }
.menu-label { color: #3E2723; font-weight: 600; transition: all 0.3s ease; }

.logout-icon { color: #D32F2F; transition: all 0.3s ease; }
.logout-label { color: #D32F2F; font-weight: 700; transition: all 0.3s ease; }

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .popover-content {
  --background: #1E1E1E;
}
:global(.dark) .popover-list {
  background: #1E1E1E;
}
:global(.dark) .menu-item {
  --background: #1E1E1E;
}

:global(.dark) .menu-icon { color: #D7CCC8; }
:global(.dark) .menu-label { color: #EFEBE9; }

:global(.dark) .logout-icon { color: #EF5350; }
:global(.dark) .logout-label { color: #EF5350; }
</style>