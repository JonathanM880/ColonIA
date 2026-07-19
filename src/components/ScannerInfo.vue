<template>
  <div class="tab-content animate-fade">
    <div class="image-header">
      <img 
  src="https://images.trvl-media.com/place/6112370/c4b3b677-e944-42f5-b739-a064fe23a58f.jpg" 
  alt="Iglesia de San Francisco de Quito" 
  class="preview-img" 
/>
      <div class="image-gradient"></div>
    </div>
    <div class="info-body">
      <h2 class="section-title">{{ t.infoTitle }}</h2>
      <p class="section-text">
        {{ t.infoText1 }}
      </p>
      <p class="section-text">
        {{ t.infoText2 }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage';
const { t } = useLanguage();
</script>

<style scoped>
/* --- ESTILOS MODO CLARO / DEFECTO --- */
.image-header { position: relative; width: 100%; height: 280px; }
.image-header img { width: 100%; height: 100%; object-fit: cover; }

.image-gradient {
  position: absolute; bottom: 0; left: 0; right: 0; height: 80px;
  background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%);
  transition: all 0.3s ease;
}

.info-body { padding: 10px 24px 30px 24px; }

.section-title { 
  color: #3E2723; 
  font-weight: 800; 
  font-size: 1.8rem; 
  margin-bottom: 10px; 
  transition: all 0.3s ease; 
}

.section-text { 
  color: #616161; 
  font-size: 1.05rem; 
  line-height: 1.7; 
  margin-bottom: 18px; 
  text-align: justify; 
  transition: all 0.3s ease; 
}

.animate-fade { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
/* Magia pura: El gradiente ahora se desvanece hacia el color oscuro del fondo general (#121212) */
:global(.dark) .image-gradient {
  background: linear-gradient(to bottom, rgba(18, 18, 18, 0) 0%, rgba(18, 18, 18, 1) 100%);
}

:global(.dark) .section-title { 
  color: #EFEBE9; 
}

:global(.dark) .section-text { 
  color: #BCAAA4; /* Un gris-arena muy suave para no cansar la vista leyendo */
}
</style>