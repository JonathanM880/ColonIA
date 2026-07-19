<template>
  <ion-modal :is-open="isOpen" @didDismiss="$emit('cerrar')" :initial-breakpoint="0.5" :breakpoints="[0, 0.5, 0.9]">
    <ion-content class="modal-content">
      <div class="modal-header">
        <div class="handle"></div>
        <h2>{{ t.aboutTitle }}</h2>
      </div>
      <div class="modal-body">
        <div class="content-card">
          <h3 class="section-title">ColonIA</h3>
          <p class="project-description">
            {{ t.aboutDescription }}
          </p>

          <div class="tech-section">
            <h4 class="tech-title">{{ t.aboutTech }}</h4>
            <ul class="tech-list">
              <li>{{ t.aboutTech1 }}</li>
              <li>{{ t.aboutTech2 }}</li>
              <li>{{ t.aboutTech3 }}</li>
              <li>{{ t.aboutTech4 }}</li>
              <li>{{ t.aboutTech5 }}</li>
            </ul>
          </div>

          <div class="credits-section">
            <h4 class="tech-title">{{ t.aboutCredits }}</h4>
            <p class="credits-text">
              {{ t.aboutCreditsText }}
            </p>
          </div>

          <div class="version-section">
            <p class="version-text">{{ t.aboutVersion }}</p>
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
  color: #4E342E; font-size: 1.5rem; font-weight: 800; margin-bottom: 15px;
  transition: all 0.3s ease;
}

.project-description {
  color: #616161; line-height: 1.7; margin-bottom: 25px; font-size: 0.95rem;
  transition: all 0.3s ease;
}

.tech-section {
  margin-bottom: 25px;
}

.tech-title {
  color: #4E342E; font-size: 1.1rem; font-weight: 700; margin-bottom: 12px;
  transition: all 0.3s ease;
}

.tech-list {
  list-style: none; padding: 0; margin: 0;
}

.tech-list li {
  color: #616161; padding: 8px 0; padding-left: 20px; position: relative;
  font-size: 0.9rem; transition: all 0.3s ease;
}

.tech-list li::before {
  content: '•'; position: absolute; left: 0; color: #4E342E; font-weight: bold;
}

.credits-section {
  margin-bottom: 20px;
}

.credits-text {
  color: #616161; line-height: 1.6; margin: 0; font-size: 0.9rem;
  transition: all 0.3s ease;
}

.version-section {
  border-top: 1px solid #EEEEEE; padding-top: 15px; margin-top: 20px;
}

.version-text {
  color: #9E9E9E; font-size: 0.85rem; margin: 0; text-align: center;
  transition: all 0.3s ease;
}

/* Dark Mode */
:global(.dark) .modal-content { --background: #121212; }
:global(.dark) .handle { background: #444444; }
:global(.dark) .modal-header h2 { color: #EFEBE9; }
:global(.dark) .content-card { background: #1E1E1E; border: 1px solid #333333; }
:global(.dark) .section-title { color: #EFEBE9; }
:global(.dark) .project-description { color: #BDBDBD; }
:global(.dark) .tech-title { color: #EFEBE9; }
:global(.dark) .tech-list li { color: #BDBDBD; }
:global(.dark) .tech-list li::before { color: #A1887F; }
:global(.dark) .credits-text { color: #BDBDBD; }
:global(.dark) .version-section { border-top-color: #333333; }
:global(.dark) .version-text { color: #757575; }
</style>
