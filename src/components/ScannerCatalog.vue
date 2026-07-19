<template>
  <div class="tab-content animate-fade">
    <div class="info-body">
      <h2 class="section-title">{{ t.catalogTitle }}</h2>
      <p class="section-text subtitle-text">{{ t.catalogSubtitle }}</p>
      
      <div class="catalog-grid">
        <div class="premium-card" @click="openModal('cupulas')">
          <span class="card-title">{{ t.cupulas }}</span>
          <ion-icon :icon="libraryOutline" class="card-icon"></ion-icon>
        </div>
        <div class="premium-card" @click="openModal('altares')">
          <span class="card-title">{{ t.altares }}</span>
          <ion-icon :icon="libraryOutline" class="card-icon"></ion-icon>
        </div>
        <div class="premium-card" @click="openModal('esculturas')">
          <span class="card-title">{{ t.esculturas }}</span>
          <ion-icon :icon="personCircleOutline" class="card-icon"></ion-icon>
        </div>
        <div class="premium-card" @click="openModal('arcos')">
          <span class="card-title">{{ t.arcos }}</span>
          <ion-icon :icon="libraryOutline" class="card-icon"></ion-icon>
        </div>
      </div>

      <CatalogDetailModal 
        :is-open="modalOpen" 
        :title="modalTitle" 
        :content="modalContent"
        :image="modalImage"
        @cerrar="modalOpen = false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { IonIcon } from '@ionic/vue';
import { libraryOutline, personCircleOutline } from 'ionicons/icons';
import CatalogDetailModal from './CatalogDetailModal.vue';
import { useLanguage } from '../composables/useLanguage';

const { t } = useLanguage();

const modalOpen = ref(false);
const modalTitle = ref('');
const modalContent = ref('');
const modalImage = ref('');

const catalogData = computed(() => ({
  cupulas: {
    title: t.value.cupulasTitle,
    content: t.value.cupulasContent,
    image: 'https://www.revistamadridhistorico.es/wp-content/uploads/2019/01/Foto-2-Vista-de-la-c%C3%BApula-scaled.jpg'
  },
  altares: {
    title: t.value.altaresTitle,
    content: t.value.altaresContent,
    image: 'https://live.staticflickr.com/7222/27504247642_132655e9cb_b.jpg'
  },
  esculturas: {
    title: t.value.esculturasTitle,
    content: t.value.esculturasContent,
    image: 'https://cvc.cervantes.es/img/quito/Paseo/igl_francisco10.jpg'
  },
  arcos: {
    title: t.value.arcosTitle,
    content: t.value.arcosContent,
    image: 'https://pbs.twimg.com/media/GMhQSHWXAAEERE-.jpg'
  }
}));

const openModal = (key: keyof typeof catalogData.value) => {
  modalTitle.value = catalogData.value[key].title;
  modalContent.value = catalogData.value[key].content;
  modalImage.value = catalogData.value[key].image;
  modalOpen.value = true;
};
</script>

<style scoped>
.info-body { padding: 10px 24px 30px 24px; }

/* --- ESTILOS MODO CLARO / DEFECTO --- */
.section-title { 
  color: #3E2723; 
  font-weight: 800; 
  font-size: 1.8rem; 
  margin-bottom: 10px; 
  transition: all 0.3s ease;
}
.subtitle-text { 
  color: #795548 !important; 
  font-weight: 600; 
  margin-bottom: 25px !important; 
  transition: all 0.3s ease;
}

.catalog-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 10px; }

.premium-card {
  background: #FAFAFA; padding: 24px 15px; border-radius: 20px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #EEEEEE; 
  transition: all 0.3s ease, transform 0.2s ease;
}
.premium-card:active { transform: scale(0.96); }

.card-title { 
  color: #3E2723; 
  font-weight: 700; 
  margin-bottom: 8px; 
  transition: all 0.3s ease;
}
.card-icon { 
  font-size: 2rem; 
  color: #4E342E; 
  transition: all 0.3s ease;
}

.animate-fade { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .section-title {
  color: #EFEBE9; /* Blanco hueso */
}
:global(.dark) .subtitle-text {
  color: #BCAAA4 !important; /* Marrón muy claro */
}

:global(.dark) .premium-card {
  background: #1E1E1E; /* Gris oscuro/carbón */
  border: 1px solid #333333;
  box-shadow: 0 4px 15px rgba(0,0,0,0.4); /* Sombra un poco más marcada para que no se pierda */
}

:global(.dark) .card-title {
  color: #EFEBE9;
}
:global(.dark) .card-icon {
  color: #D7CCC8; /* Arena claro */
}
</style>