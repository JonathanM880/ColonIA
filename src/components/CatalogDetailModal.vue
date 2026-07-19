<template>
  <ion-modal :is-open="isOpen" @didDismiss="$emit('cerrar')" :initial-breakpoint="0.5" :breakpoints="[0, 0.5, 0.9]">
    <ion-content class="modal-content">
      <div class="modal-header">
        <div class="handle"></div>
        <h2>{{ title }}</h2>
      </div>
      <div class="modal-body">
        <div class="content-card">
          <img :src="image" v-if="image" class="detail-image" />
          <div class="content-text" v-html="formattedContent"></div>
        </div>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonContent } from '@ionic/vue';
import { computed } from 'vue';

const props = defineProps({
  isOpen: Boolean,
  title: String,
  content: String,
  image: String
});

defineEmits(['cerrar']);

const formattedContent = computed(() => {
  if (!props.content) return '';
  
  // Convertir bullets • a <li> y negrita ** a <strong>
  let formatted = props.content;
  
  // Convertir saltos de línea dobles a párrafos
  formatted = formatted.replace(/\n\n/g, '</p><p>');
  
  // Convertir bullets • a list items
  formatted = formatted.replace(/• /g, '<li>');
  formatted = formatted.replace(/<li>(.*?)(?=<li>|$)/g, '<li>$1</li>');
  
  // Envolver listas en <ul>
  formatted = formatted.replace(/(<li>.*?<\/li>)+/g, '<ul>$&</ul>');
  
  // Convertir **texto** a <strong>texto</strong>
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Envolver todo en párrafo si no tiene etiquetas
  if (!formatted.startsWith('<')) {
    formatted = '<p>' + formatted + '</p>';
  }
  
  return formatted;
});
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

.detail-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 15px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.content-text { 
  color: #616161; line-height: 1.8; 
  font-size: 0.95rem; margin: 0;
}

.content-text p {
  margin-bottom: 15px;
}

.content-text ul {
  margin: 15px 0;
  padding-left: 20px;
}

.content-text li {
  margin-bottom: 8px;
  line-height: 1.6;
}

.content-text strong {
  color: #4E342E;
  font-weight: 700;
}

/* Dark Mode */
:global(.dark) .modal-content { --background: #121212; }
:global(.dark) .handle { background: #444444; }
:global(.dark) .modal-header h2 { color: #EFEBE9; }
:global(.dark) .content-card { background: #1E1E1E; border: 1px solid #333333; }
:global(.dark) .detail-image { box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
:global(.dark) .content-text { color: #BDBDBD; }
:global(.dark) .content-text strong { color: #EFEBE9; }
</style>
