<template>
  <ion-modal :is-open="isOpen" @didDismiss="$emit('cerrar')" :initial-breakpoint="0.5" :breakpoints="[0, 0.5, 0.9]">
    <ion-content class="modal-content">
      <div class="modal-header">
        <div class="handle"></div>
        <h2>Resultado de la IA</h2>
      </div>
      <div class="modal-body">
        <img :src="fotoUrl" v-if="fotoUrl" class="preview-img" />
        
        <div v-if="!iaCargando && !resultado?.titulo && !resultado?.error && fotoUrl" class="btn-container">
          <button class="analizar-btn" @click="$emit('analizar')">
            Analizar
          </button>
        </div>

        <div class="loading-container" v-if="iaCargando">
          <div class="spinner"></div>
          <p class="loading-text">Analizando...</p>
        </div>

        <div class="ia-result-card error-card" v-if="!iaCargando && resultado?.error">
          <h3 class="ia-title error-title">Imagen no reconocida</h3>
          <p class="resultado-text">{{ resultado.error }}</p>
        </div>

        <div class="ia-result-card" v-if="!iaCargando && resultado?.titulo && !resultado?.error">
          <h3 class="ia-title">{{ resultado.titulo }}</h3>
          <p class="confidence">Porcentaje de exactitud: {{ resultado.precision }}%</p>
          <p class="resultado-text">
            {{ resultado.descripcion }}
          </p>
        </div>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonContent } from '@ionic/vue';

defineProps({
  isOpen: Boolean,
  fotoUrl: String,
  iaCargando: Boolean,
  resultado: Object
});

defineEmits(['cerrar', 'analizar']);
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

.modal-body { padding-bottom: 40px; }

.preview-img { 
  width: 90%; margin: 0 auto; display: block; border-radius: 20px; 
  box-shadow: 0 8px 20px rgba(0,0,0,0.1); 
  transition: all 0.3s ease;
}

.btn-container { text-align: center; margin-top: 20px; }
.analizar-btn {
  background: #4E342E; color: white; padding: 12px 30px;
  border-radius: 25px; border: none; font-weight: bold;
  font-size: 1rem; cursor: pointer; box-shadow: 0 4px 10px rgba(78,52,46,0.3);
  transition: transform 0.2s ease, background 0.3s ease;
}
.analizar-btn:active {
  transform: scale(0.95);
}

.ia-result-card {
  width: 90%; margin: 20px auto 0 auto; background: #FAFAFA; border-radius: 20px;
  padding: 20px; border: 1px solid #EEEEEE; box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.ia-title { color: #4E342E; font-size: 1.4rem; font-weight: 800; margin-bottom: 8px; }
.confidence { color: #8D6E63; font-weight: 700; margin-bottom: 15px; }
.resultado-text { color: #616161; line-height: 1.7; text-align: justify; }

/* Estilos del Spinner y Carga */
.loading-container { 
  display: flex; justify-content: center; align-items: center; padding: 40px 0; margin-top: 20px; flex-direction: column; 
}
.loading-text { color: #8D6E63; font-weight: 600; font-size: 1.1rem; margin-top: 15px; }

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #EFEBE9;
  border-top-color: #4E342E;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-card { border: 1px solid #FFCDD2; background: #FFEBEE; }
.error-title { color: #D32F2F; }

/* Dark Mode */
:global(.dark) .modal-content { --background: #121212; }
:global(.dark) .handle { background: #444444; }
:global(.dark) .modal-header h2 { color: #EFEBE9; }
:global(.dark) .ia-result-card { background: #1E1E1E; border: 1px solid #333333; }
:global(.dark) .ia-title { color: #EFEBE9; }
:global(.dark) .resultado-text { color: #BDBDBD; }
:global(.dark) .error-card { border: 1px solid #5C2B29; background: #2A1615; }
:global(.dark) .loading-text { color: #A1887F; }
:global(.dark) .spinner {
  border-color: #333333;
  border-top-color: #A1887F;
}
</style>