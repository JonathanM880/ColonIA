<template>
  <ion-page>
    <ion-content fullscreen class="ion-no-scroll">
      <div class="pattern-background">
        <div class="glass-overlay">
          
          <div class="header-section">
            <div class="logo-box">
              <ion-icon :icon="business" class="main-icon"></ion-icon>
            </div>
            <h1 class="app-title">Colon<span class="highlight">IA</span></h1>
            <p class="app-subtitle">San Francisco de Quito</p>
          </div>

          <AuthMenu 
            v-if="vistaActual === 'menu'" 
            @cambiarVista="vistaActual = $event" 
          />
          
          <AuthLogin 
            v-if="vistaActual === 'login'" 
            @volver="vistaActual = 'menu'" 
          />
          
          <AuthRegister 
            v-if="vistaActual === 'registro'" 
            @volver="vistaActual = 'menu'" 
          />

          <div class="footer-section">
            <div class="gold-line"></div>
          </div>

        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { IonPage, IonContent, IonIcon } from '@ionic/vue';
import { business } from 'ionicons/icons';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';

// Importamos los 3 nuevos componentes
import AuthMenu from '@/components/AuthMenu.vue';
import AuthLogin from '@/components/AuthLogin.vue';
import AuthRegister from '@/components/AuthRegister.vue';

const vistaActual = ref('menu'); 

onMounted(() => {
  GoogleAuth.initialize({
    clientId: '688219428641-vquoohpgn6kq2vhveqb94d028ikge9u1.apps.googleusercontent.com', 
    scopes: ['profile', 'email'],
    grantOfflineAccess: true,
  });
});
</script>

<style scoped>
.ion-no-scroll { --overflow: hidden; }

/* --- ESTILOS MODO CLARO / DEFECTO --- */
.pattern-background {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-color: #3e2723;
  background-image: 
    repeating-linear-gradient(45deg, rgba(255, 243, 224, 0.12) 0px, rgba(255, 243, 224, 0.12) 2px, transparent 2px, transparent 35px),
    repeating-linear-gradient(-45deg, rgba(255, 243, 224, 0.12) 0px, rgba(255, 243, 224, 0.12) 2px, transparent 2px, transparent 35px),
    radial-gradient(circle at center, #5d4037 0%, #2b1a15 100%);
  transition: all 0.4s ease;
}

.glass-overlay {
  height: 100%; width: 100%;
  display: flex; flex-direction: column; justify-content: space-between; align-items: center;
  padding: 9vh 6vw 5vh 6vw; box-sizing: border-box;
}

/* --- LOGO Y HEADER --- */
.header-section {
  width: 100%; text-align: center;
  display: flex; flex-direction: column; align-items: center;
}

.logo-box {
  background: rgba(255, 243, 224, 0.08); border: 2px solid rgba(215, 204, 200, 0.3); border-radius: 24px;
  width: 22vw; height: 22vw; max-width: 105px; max-height: 105px; min-width: 80px; min-height: 80px;
  display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
  transition: all 0.3s ease;
}

.main-icon { font-size: 4rem; color: #fff3e0; transition: all 0.3s ease; }
.app-title { color: #ffffff; font-size: calc(2rem + 1.6vw); font-weight: 900; margin: 18px 0 4px 0; letter-spacing: 1.5px; transition: all 0.3s ease; }
.highlight { color: #d7ccc8; transition: all 0.3s ease; }
.app-subtitle { color: #bcaaa4; font-size: calc(0.8rem + 0.3vw); letter-spacing: 3px; text-transform: uppercase; font-weight: 600; transition: all 0.3s ease; }

/* --- FOOTER --- */
.footer-section { width: 100%; display: flex; justify-content: center; }
.gold-line { height: 4px; width: 25%; max-width: 80px; background-color: rgba(255, 243, 224, 0.35); border-radius: 10px; transition: all 0.3s ease; }

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .pattern-background {
  background-color: #121212;
  background-image: 
    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 2px, transparent 2px, transparent 35px),
    repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 2px, transparent 2px, transparent 35px),
    radial-gradient(circle at center, #1E1E1E 0%, #080808 100%);
}

:global(.dark) .logo-box {
  background: rgba(255, 255, 255, 0.03);
  border: 2px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.8);
}

:global(.dark) .main-icon { color: #EFEBE9; }
:global(.dark) .app-title { color: #EFEBE9; }
:global(.dark) .highlight { color: #A1887F; } /* Un tono arena apagado para acento */
:global(.dark) .app-subtitle { color: #8D6E63; }

:global(.dark) .gold-line {
  background-color: rgba(255, 255, 255, 0.15);
}
</style>