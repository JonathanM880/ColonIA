<template>
  <div class="tab-content animate-fade">
    <div class="info-body">
      
      <div class="config-header">
        <h2 class="section-title">{{ t.configTitle }}</h2>
        <p class="section-text subtitle-text">{{ t.configSubtitle }}</p>
      </div>

      <h3 class="group-title">{{ t.general }}</h3>
      <div class="config-card">
        <ion-list lines="full" class="custom-list">
          
          <ion-item button class="custom-item">
            <div slot="start" class="icon-box box-purple">
              <ion-icon :icon="moon"></ion-icon>
            </div>
            <ion-label class="config-label">{{ t.darkMode }}</ion-label>
            <ion-toggle slot="end" :checked="modoOscuroActivado" @ionChange="cambiarModoOscuro"></ion-toggle>
          </ion-item>

          <ion-item button class="custom-item" @click="toggleLanguage">
            <div slot="start" class="icon-box box-blue">
              <ion-icon :icon="language"></ion-icon>
            </div>
            <ion-label class="config-label">{{ t.language }}</ion-label>
            <ion-note slot="end" class="config-note">{{ currentLanguage === 'es' ? t.spanish : t.english }}</ion-note>
          </ion-item>

          <ion-item button class="custom-item" @click="userGuideOpen = true">
            <div slot="start" class="icon-box box-green">
              <ion-icon :icon="book"></ion-icon>
            </div>
            <ion-label class="config-label">{{ t.userGuide }}</ion-label>
          </ion-item>

        </ion-list>
      </div>

      <h3 class="group-title">{{ t.information }}</h3>
      <div class="config-card">
        <ion-list lines="full" class="custom-list">
          
          <ion-item button class="custom-item" @click="aboutProjectOpen = true">
            <div slot="start" class="icon-box box-teal">
              <ion-icon :icon="informationCircle"></ion-icon>
            </div>
            <ion-label class="config-label">{{ t.aboutProject }}</ion-label>
          </ion-item>

          <ion-item button class="custom-item" @click="termsPrivacyOpen = true">
            <div slot="start" class="icon-box box-orange">
              <ion-icon :icon="shieldCheckmark"></ion-icon>
            </div>
            <ion-label class="config-label">{{ t.termsPrivacy }}</ion-label>
          </ion-item>

        </ion-list>
      </div>

      <h3 class="group-title">{{ t.account }}</h3>
      <div class="config-card danger-zone">
        <ion-list lines="none" class="custom-list">
          
          <ion-item button class="custom-item">
            <div slot="start" class="icon-box box-red">
              <ion-icon :icon="trash"></ion-icon>
            </div>
            <ion-label class="danger-text">{{ t.deleteAccount }}</ion-label>
          </ion-item>

        </ion-list>
      </div>

      <UserGuideModal :is-open="userGuideOpen" @cerrar="userGuideOpen = false" />
      <AboutProjectModal :is-open="aboutProjectOpen" @cerrar="aboutProjectOpen = false" />
      <TermsPrivacyModal :is-open="termsPrivacyOpen" @cerrar="termsPrivacyOpen = false" />

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonList, IonItem, IonIcon, IonLabel, IonNote, IonToggle } from '@ionic/vue';
import { 
  moon, 
  language, 
  book, 
  informationCircle, 
  shieldCheckmark, 
  trash 
} from 'ionicons/icons';
import { useLanguage } from '../composables/useLanguage';
import UserGuideModal from './UserGuideModal.vue';
import AboutProjectModal from './AboutProjectModal.vue';
import TermsPrivacyModal from './TermsPrivacyModal.vue';

const { language: currentLanguage, t, toggleLanguage } = useLanguage();

// Lógica real del Modo Oscuro
const modoOscuroActivado = ref(document.body.classList.contains('dark'));

const cambiarModoOscuro = (event: any) => {
  modoOscuroActivado.value = event.detail.checked;
  if (modoOscuroActivado.value) {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
};

// Modal states
const userGuideOpen = ref(false);
const aboutProjectOpen = ref(false);
const termsPrivacyOpen = ref(false);
</script>

<style scoped>
.info-body { padding: 10px 24px 50px 24px; }

/* --- ESTILOS MODO CLARO / DEFECTO --- */
.config-header { margin-bottom: 25px; text-align: center; }
.section-title { color: #3E2723; font-weight: 800; font-size: 1.8rem; margin: 0 0 5px 0; transition: all 0.3s ease; }
.subtitle-text { color: #795548; font-weight: 600; margin: 0; font-size: 0.9rem; transition: all 0.3s ease; }

.group-title {
  color: #795548; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: 1px; margin: 20px 0 10px 15px; transition: all 0.3s ease;
}

.config-card {
  background: #FAFAFA; border-radius: 20px; overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #EEEEEE;
  margin-bottom: 20px; transition: all 0.3s ease;
}

.custom-list { background: transparent; padding: 0; }

/* Agregamos --color explícito para forzar la UI nativa de Ionic */
.custom-item { 
  --background: transparent; 
  --color: #3E2723 !important; 
  --padding-start: 15px; 
  --inner-padding-end: 15px; 
  height: 65px; 
}

/* Clases específicas con !important para bloquear el Modo Oscuro del celular */
.config-label { color: #3E2723 !important; font-weight: 600; font-size: 1.05rem; transition: all 0.3s ease; }
.config-note { color: #9E9E9E !important; font-size: 0.9rem; transition: all 0.3s ease; }

/* Cajitas de colores base */
.icon-box {
  width: 34px; height: 34px; border-radius: 10px; display: flex;
  justify-content: center; align-items: center; margin-right: 15px;
  transition: all 0.3s ease;
}
.icon-box ion-icon { font-size: 1.2rem; }

.box-purple { background: #E8EAF6; color: #5C6BC0; }
.box-blue { background: #E3F2FD; color: #42A5F5; }
.box-green { background: #E8F5E9; color: #66BB6A; }
.box-teal { background: #E0F2F1; color: #26A69A; }
.box-orange { background: #FFF3E0; color: #FFA726; }
.box-red { background: #FFEBEE; color: #EF5350; }

.danger-zone { border: 1px solid #FFCDD2; transition: all 0.3s ease; }
.danger-text { color: #D32F2F !important; font-weight: 700; }

.animate-fade { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO (DE LA APP) 🌙 --- */
:global(.dark) .section-title { color: #EFEBE9; }
:global(.dark) .subtitle-text { color: #BCAAA4; }
:global(.dark) .group-title { color: #A1887F; }

:global(.dark) .config-card {
  background: #1E1E1E;
  border: 1px solid #333333;
  box-shadow: 0 4px 15px rgba(0,0,0,0.4);
}

:global(.dark) .custom-item { --color: #EFEBE9 !important; }
:global(.dark) .config-label { color: #EFEBE9 !important; }
:global(.dark) .config-note { color: #BDBDBD !important; }

/* Hacemos que los fondos de los iconos sean semitransparentes en oscuro */
:global(.dark) .box-purple { background: rgba(92, 107, 192, 0.2); }
:global(.dark) .box-blue { background: rgba(66, 165, 245, 0.2); }
:global(.dark) .box-green { background: rgba(102, 187, 106, 0.2); }
:global(.dark) .box-teal { background: rgba(38, 166, 154, 0.2); }
:global(.dark) .box-orange { background: rgba(255, 167, 38, 0.2); }
:global(.dark) .box-red { background: rgba(239, 83, 80, 0.2); }

/* Ajuste sutil para la zona de peligro */
:global(.dark) .danger-zone {
  border: 1px solid rgba(239, 83, 80, 0.3);
  background: rgba(239, 83, 80, 0.05); 
}
:global(.dark) .danger-text { color: #EF5350 !important; }
</style>