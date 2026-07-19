<template>
  <div class="tab-content animate-fade">
    <div class="info-body">
      <h2 class="section-title">{{ t.mapTitle }}</h2>
      <p class="section-text subtitle-text">{{ t.mapSubtitle }}</p>

      <div id="mapa-quito" class="real-map-container"></div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '../composables/useLanguage';

const { t } = useLanguage();

onMounted(() => {
  // Coordenadas exactas de la Iglesia de San Francisco
  const latQuito = -0.220164;
  const lngQuito = -78.515403;

  // Inicializamos el mapa y lo centramos en las coordenadas con zoom 17
  const mapa = L.map('mapa-quito').setView([latQuito, lngQuito], 17);

  // Le ponemos la capa de mapa de OpenStreetMap (¡Gratis y sin API Keys!)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(mapa);

  // Truco para arreglar las rutas de los iconos por defecto de Leaflet en Vite/Vue
  const iconoMarcador = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  // Añadimos el pin rojo en San Francisco
  L.marker([latQuito, lngQuito], { icon: iconoMarcador })
    .addTo(mapa)
    .bindPopup('<b style="color: #4E342E;">Iglesia de San Francisco</b><br>Centro Histórico de Quito.')
    .openPopup();
});
</script>

<style scoped>
.info-body { padding: 10px 24px 30px 24px; }

/* --- ESTILOS MODO CLARO / DEFECTO --- */
.section-title { 
  color: #3E2723; 
  font-weight: 800; 
  font-size: 1.8rem; 
  margin-bottom: 5px; 
  transition: all 0.3s ease; 
}
.subtitle-text { 
  color: #795548; 
  font-weight: 600; 
  margin-bottom: 15px; 
  transition: all 0.3s ease; 
}

/* Estilo para que el mapa se vea como una tarjeta premium */
.real-map-container {
  width: 100%;
  height: calc(100vh - 350px); 
  min-height: 450px;
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  border: 3px solid #EFEBE9;
  z-index: 1;
  transition: all 0.3s ease;
}

.animate-fade { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

/* --- 🌙 AJUSTES EXCLUSIVOS MODO OSCURO 🌙 --- */
:global(.dark) .section-title { color: #EFEBE9; }
:global(.dark) .subtitle-text { color: #BCAAA4; }

:global(.dark) .real-map-container {
  border: 3px solid #333333;
  box-shadow: 0 8px 25px rgba(0,0,0,0.4);
}

/* 🗺️ MAGIA PURA: Filtro CSS para convertir el mapa claro en nocturno */
:global(.dark) .real-map-container :deep(.leaflet-tile-pane) {
  filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
  transition: filter 0.3s ease;
}

/* Oscurecer un poco el popup de Leaflet para que no desentone tanto */
:global(.dark) .real-map-container :deep(.leaflet-popup-content-wrapper),
:global(.dark) .real-map-container :deep(.leaflet-popup-tip) {
  background: #EFEBE9;
}
</style>