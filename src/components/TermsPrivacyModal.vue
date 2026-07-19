<template>
  <ion-modal :is-open="isOpen" @didDismiss="$emit('cerrar')" :initial-breakpoint="0.5" :breakpoints="[0, 0.5, 0.9]">
    <ion-content class="modal-content">
      <div class="modal-header">
        <div class="handle"></div>
        <h2>{{ t.termsTitle }}</h2>
      </div>
      <div class="modal-body">
        <div class="content-card">
          <h3 class="section-title">{{ t.termsServiceTitle }}</h3>
          <p class="terms-text">
            {{ t.termsServiceText }}
          </p>

          <h4 class="subsection-title">{{ t.termsUsageTitle }}</h4>
          <p class="terms-text">
            {{ t.termsUsageText }}
          </p>

          <h4 class="subsection-title">{{ t.termsPrivacyTitle }}</h4>
          <p class="terms-text">
            {{ t.termsPrivacyText }}
          </p>

          <h4 class="subsection-title">{{ t.termsIntellectualTitle }}</h4>
          <p class="terms-text">
            {{ t.termsIntellectualText }}
          </p>

          <h4 class="subsection-title">{{ t.termsLiabilityTitle }}</h4>
          <p class="terms-text">
            {{ t.termsLiabilityText }}
          </p>

          <div class="contact-section">
            <p class="contact-text">
              {{ t.termsContactText }}
            </p>
          </div>

          <div class="accept-section">
            <p class="accept-text">
              {{ t.termsAcceptText }}
            </p>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonContent } from '@ionic/vue';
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

.section-title {
  color: #4E342E; font-size: 1.3rem; font-weight: 800; margin-bottom: 15px;
  transition: all 0.3s ease;
}

.terms-text {
  color: #616161; line-height: 1.7; margin-bottom: 20px; font-size: 0.9rem;
  transition: all 0.3s ease;
}

.subsection-title {
  color: #4E342E; font-size: 1rem; font-weight: 700; margin-bottom: 10px; margin-top: 20px;
  transition: all 0.3s ease;
}

.contact-section {
  margin-top: 25px; padding-top: 20px; border-top: 1px solid #EEEEEE;
}

.contact-text {
  color: #616161; line-height: 1.6; margin: 0; font-size: 0.9rem;
  transition: all 0.3s ease;
}

.accept-section {
  margin-top: 20px; background: #E8F5E9; padding: 15px; border-radius: 12px;
  border: 1px solid #C8E6C9; transition: all 0.3s ease;
}

.accept-text {
  color: #2E7D32; font-weight: 600; margin: 0; font-size: 0.85rem; text-align: center;
  transition: all 0.3s ease;
}

/* Dark Mode */
:global(.dark) .modal-content { --background: #121212; }
:global(.dark) .handle { background: #444444; }
:global(.dark) .modal-header h2 { color: #EFEBE9; }
:global(.dark) .content-card { background: #1E1E1E; border: 1px solid #333333; }
:global(.dark) .section-title { color: #EFEBE9; }
:global(.dark) .terms-text { color: #BDBDBD; }
:global(.dark) .subsection-title { color: #EFEBE9; }
:global(.dark) .contact-section { border-top-color: #333333; }
:global(.dark) .contact-text { color: #BDBDBD; }
:global(.dark) .accept-section { background: rgba(46, 125, 50, 0.1); border: 1px solid rgba(46, 125, 50, 0.3); }
:global(.dark) .accept-text { color: #81C784; }
</style>
