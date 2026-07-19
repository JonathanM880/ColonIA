<template>
  <ion-modal :is-open="isOpen" @didDismiss="$emit('cerrar')" :initial-breakpoint="0.5" :breakpoints="[0, 0.5, 0.9]">
    <ion-content class="modal-content">
      <div class="modal-header">
        <div class="handle"></div>
        <h2>{{ t.userGuideTitle }}</h2>
      </div>
      <div class="modal-body">
        <div class="content-card">
          <h3 class="guide-title">{{ t.userGuideSubtitle }}</h3>
          <div class="guide-step">
            <span class="step-number">1</span>
            <p class="step-text">{{ t.userGuideStep1 }}</p>
          </div>
          <div class="guide-step">
            <span class="step-number">2</span>
            <p class="step-text">{{ t.userGuideStep2 }}</p>
          </div>
          <div class="guide-step">
            <span class="step-number">3</span>
            <p class="step-text">{{ t.userGuideStep3 }}</p>
          </div>
          <div class="guide-step">
            <span class="step-number">4</span>
            <p class="step-text">{{ t.userGuideStep4 }}</p>
          </div>
          <div class="guide-step">
            <span class="step-number">5</span>
            <p class="step-text">{{ t.userGuideStep5 }}</p>
          </div>
          
          <div class="tip-box">
            <ion-icon :icon="bulb" class="tip-icon"></ion-icon>
            <p class="tip-text">{{ t.userGuideTip }}</p>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonContent, IonIcon } from '@ionic/vue';
import { bulb } from 'ionicons/icons';
import { useLanguage } from '../composables/useLanguage';

defineProps({
  isOpen: Boolean
});

defineEmits(['cerrar']);

const { t } = useLanguage();
</script>

<style scoped>
.modal-content { 
  --background: #FFFFFF; 
  transition: all 0.3s ease;
}

.modal-header { text-align: center; padding-top: 12px; }
.handle { 
  width: 45px; height: 5px; background: #D7CCC8; 
  border-radius: 20px; margin: 0 auto 12px auto; 
  transition: all 0.3s ease;
}

.modal-header h2 { 
  color: #3E2723; font-weight: 800; 
  transition: all 0.3s ease;
}

.modal-body { padding: 0 20px 40px 20px; }

.content-card {
  background: #FAFAFA; border-radius: 20px;
  padding: 20px; border: 1px solid #EEEEEE; 
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.guide-title {
  color: #4E342E; font-size: 1.3rem; font-weight: 800; margin-bottom: 20px;
  transition: all 0.3s ease;
}

.guide-step {
  display: flex; align-items: flex-start; margin-bottom: 20px;
}

.step-number {
  width: 32px; height: 32px; background: #4E342E; color: white;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 1rem; flex-shrink: 0; margin-right: 15px;
  transition: all 0.3s ease;
}

.step-text {
  color: #616161; line-height: 1.6; margin: 0; font-size: 0.95rem;
  transition: all 0.3s ease;
}

.tip-box {
  background: #FFF3E0; border-radius: 15px; padding: 15px;
  margin-top: 25px; display: flex; align-items: flex-start;
  border: 1px solid #FFE0B2; transition: all 0.3s ease;
}

.tip-icon {
  font-size: 1.5rem; color: #FFA726; margin-right: 12px; flex-shrink: 0;
  transition: all 0.3s ease;
}

.tip-text {
  color: #5D4037; line-height: 1.5; margin: 0; font-size: 0.9rem;
  transition: all 0.3s ease;
}

/* Dark Mode */
:global(.dark) .modal-content { --background: #121212; }
:global(.dark) .handle { background: #444444; }
:global(.dark) .modal-header h2 { color: #EFEBE9; }
:global(.dark) .content-card { background: #1E1E1E; border: 1px solid #333333; }
:global(.dark) .guide-title { color: #EFEBE9; }
:global(.dark) .step-number { background: #A1887F; }
:global(.dark) .step-text { color: #BDBDBD; }
:global(.dark) .tip-box { background: rgba(255, 167, 38, 0.1); border: 1px solid rgba(255, 167, 38, 0.3); }
:global(.dark) .tip-icon { color: #FFA726; }
:global(.dark) .tip-text { color: #D7CCC8; }
</style>
