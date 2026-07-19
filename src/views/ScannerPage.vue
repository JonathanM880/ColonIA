<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="premium-header">
        
        <ion-buttons slot="start">
          <ion-button class="icon-btn" @click="vistaActual = 'configuracion'">
            <ion-icon :icon="menuOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
        
        <ion-title class="header-title">Colon<span class="highlight">IA</span></ion-title>
        
        <ion-buttons slot="end">
          <ion-button class="icon-btn" id="profile-trigger">
            <ion-icon :icon="personCircleOutline"></ion-icon>
          </ion-button>
        </ion-buttons>

      </ion-toolbar>
    </ion-header>

    <ScannerProfileMenu 
      @cambiarVista="vistaActual = $event"
      @cerrarSesion="cerrarSesion"
    />

    <ion-content class="premium-content">
      
      <ScannerInfo v-if="vistaActual === 'info'" />
      <ScannerCatalog v-if="vistaActual === 'catalogo'" />
      <ScannerMap v-if="vistaActual === 'mapa'" />
      <ScannerProfile v-if="vistaActual === 'perfil'" />
      <ScannerConfig v-if="vistaActual === 'configuracion'" /> <div class="bottom-spacer"></div>
    </ion-content>

    <div class="floating-scanner-container">
      <button class="scanner-btn" @click="abrirOpcionesEscaner" :disabled="iaCargando">
        <ion-icon :icon="cameraOutline" class="scanner-icon"></ion-icon>
      </button>
      <span class="scanner-label">ESCANEAR</span>
    </div>

    <div class="custom-bottom-nav">
      <div class="nav-item" :class="{ 'active': vistaActual === 'info' }" @click="vistaActual = 'info'">
        <ion-icon :icon="libraryOutline"></ion-icon>
        <span>Iglesia</span>
      </div>
      <div class="nav-item center-nav-item" :class="{ 'active': vistaActual === 'catalogo' }" @click="vistaActual = 'catalogo'">
        <ion-icon :icon="imagesOutline"></ion-icon>
        <span>Catálogo</span>
      </div>
      <div class="nav-item" :class="{ 'active': vistaActual === 'mapa' }" @click="vistaActual = 'mapa'">
        <ion-icon :icon="mapOutline"></ion-icon>
        <span>Mapa</span>
      </div>
    </div>

    <ScannerResultModal 
      :isOpen="mostrarModal" 
      :fotoUrl="fotoTomada"
      :iaCargando="iaCargando"
      :resultado="iaResultado"
      @cerrar="cerrarModal" 
      @analizar="ejecutarAnalisisIA"
    />

  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { supabase } from '@/supabaseClient';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, actionSheetController } from '@ionic/vue';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { menuOutline, personCircleOutline, libraryOutline, imagesOutline, mapOutline, cameraOutline } from 'ionicons/icons';

import ScannerInfo from '@/components/ScannerInfo.vue';
import ScannerCatalog from '@/components/ScannerCatalog.vue';
import ScannerMap from '@/components/ScannerMap.vue';
import ScannerResultModal from '@/components/ScannerResultModal.vue';
import ScannerProfileMenu from '@/components/ScannerProfileMenu.vue'; 
import ScannerProfile from '@/components/ScannerProfile.vue'; 
import ScannerConfig from '@/components/ScannerConfig.vue'; 

const router = useRouter();
const vistaActual = ref('info');
const mostrarModal = ref(false);
const fotoTomada = ref('');
const iaCargando = ref(false);
const iaResultado = ref({ titulo: '', precision: 0, descripcion: '', error: '' });

const cerrarSesion = async () => {
  const { error } = await supabase.auth.signOut();
  if (!error) {
    router.push('/');
  }
};

const cerrarModal = () => {
  if (!iaCargando.value) mostrarModal.value = false;
};

const abrirOpcionesEscaner = async () => {
  const actionSheet = await actionSheetController.create({
    header: 'Seleccionar imagen',
    buttons: [
      {
        text: 'Tomar foto', icon: cameraOutline,
        handler: () => capturarFoto(CameraSource.Camera)
      },
      {
        text: 'Subir desde galería', icon: imagesOutline,
        handler: () => capturarFoto(CameraSource.Photos)
      },
      { text: 'Cancelar', role: 'cancel' }
    ]
  });
  await actionSheet.present();
};

const capturarFoto = async (source: CameraSource) => {
  try {
    const image = await Camera.getPhoto({
      quality: 75, 
      width: 1024,  
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: source
    });

    const base64Data = image.base64String;
    fotoTomada.value = `data:image/jpeg;base64,${base64Data}`;
    mostrarModal.value = true;
    iaResultado.value = { titulo: '', precision: 0, descripcion: '', error: '' };
  } catch (error) {
    console.error("Error al capturar la foto:", error);
  }
};

const ejecutarAnalisisIA = async () => {
  if (iaCargando.value) return;
  
  iaCargando.value = true;
  try {
    const base64Data = fotoTomada.value; 
    const githubToken = import.meta.env.VITE_GITHUB_TOKEN;

    if (!githubToken) {
      throw new Error("Llave VITE_GITHUB_TOKEN no encontrada en .env");
    }

    const systemPrompt = `Eres un sistema automatizado de análisis de arquitectura colonial y arte barroco de la Escuela Quiteña (Iglesia de San Francisco en Quito).
    REGLA ABSOLUTA: No saludes, no te despidas, no ofrezcas ayuda, no uses lenguaje conversacional. Tu única función es devolver EXCLUSIVAMENTE un objeto JSON válido.
    
    Si reconoces un elemento arquitectónico o artístico, devuelve:
    {"titulo": "NOMBRE TÉCNICO DEL ELEMENTO EN MAYÚSCULAS (si logras reconocer un objeto/elemento intenta ser mas específico y tambien poner el elemento que logras ver y su ubicación aproximada en la iglesia)", "precision": PORCENTAJE DE CERTEZA, "descripcion": "Descripción histórica técnica, formal y precisa de máximo 30 palabras."}
    
    Si la imagen no presenta señales suficientes de arquitectura colonial, arte religioso, algun tipo de arte o elementos relacionados con la Iglesia de San Francisco (por ejemplo: frutas, plantas, animales, vehículos, personas, objetos cotidianos, edificios modernos o imágenes sin relación patrimonial), devuelve únicamente:
    {"titulo": "ELEMENTO NO RECONOCIDO", "precision": 0, "descripcion": "No se detectaron patrones arquitectónicos o artísticos correspondientes a la Escuela Quiteña."}`;

    const response = await fetch("https://models.inference.ai.azure.com/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${githubToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o", 
        response_format: { type: "json_object" }, 
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: [
              { type: "image_url", image_url: { url: base64Data } }
            ]
          }
        ],
        temperature: 0 
      })
    });

    if (!response.ok) {
       const errorDetails = await response.text();
       throw new Error(`Error ${response.status}: ${errorDetails}`);
    }

    const data = await response.json();
    let responseText = data.choices[0].message.content;
    
    // Limpieza de formato markdown por seguridad
    responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(responseText);

    iaResultado.value = {
      titulo: parsed.titulo || 'ERROR DE PARSEO',
      precision: parsed.precision || 0,
      descripcion: parsed.descripcion || 'El modelo no devolvió una estructura esperada.',
      error: ''
    };

  } catch (error: any) {
    console.error("Error crítico en IA:", error);
    iaResultado.value.error = `Fallo en el servicio: ${error.message}`;
  } finally {
    iaCargando.value = false;
  }
};
</script>

<style scoped>
.premium-header { 
  --background: #4E342E; 
  --border-width: 0; padding: 8px 0; box-shadow: 0 4px 15px rgba(0,0,0,0.15); 
  transition: all 0.3s ease;
}
.header-title { color: #FFFFFF; font-weight: 900; font-size: 1.5rem; letter-spacing: 1px; text-align: center; }
.highlight { color: #D7CCC8; transition: all 0.3s ease; }
.icon-btn { --color: #FFFFFF; font-size: 1.6rem; }

.premium-content { 
  --background: #FFFFFF; 
  transition: all 0.3s ease;
}
.bottom-spacer { height: 160px; }

.floating-scanner-container {
  position: fixed; bottom: 95px; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; z-index: 20;
}
.scanner-btn {
  background: #4E342E; width: 70px; height: 70px; border-radius: 50%; border: none;
  box-shadow: 0 8px 25px rgba(78,52,46,0.4); display: flex; justify-content: center; align-items: center; cursor: pointer;
  transition: all 0.3s ease;
}
.scanner-btn:active { transform: scale(0.92); }
.scanner-icon { color: #FFFFFF; font-size: 2.2rem; }
.scanner-label { 
  margin-top: 10px; font-size: 0.75rem; font-weight: 800; color: #FFFFFF; 
  background: #4E342E; padding: 4px 12px; border-radius: 12px; letter-spacing: 1px; 
  transition: all 0.3s ease;
}

.custom-bottom-nav {
  position: fixed; bottom: 0; left: 0; width: 100%; height: 75px; background-color: #F5F5F5;
  display: flex; justify-content: space-around; align-items: center;
  border-top-left-radius: 25px; border-top-right-radius: 25px; box-shadow: 0 -5px 20px rgba(0,0,0,0.08);
  border-top: 1px solid #E0E0E0; z-index: 10; padding-bottom: 10px;
  transition: all 0.3s ease;
}
.nav-item {
  display: flex; flex-direction: column; align-items: center; color: #9E9E9E; width: 30%; transition: all 0.3s ease; cursor: pointer;
}
.nav-item ion-icon { font-size: 1.6rem; margin-bottom: 4px; }
.nav-item span { font-size: 0.75rem; font-weight: 600; }
.nav-item.active { color: #4E342E; transition: all 0.3s ease; }

:global(.dark) .premium-content {
  --background: #121212;
}

:global(.dark) .premium-header {
  --background: #1A1A1A;
  box-shadow: 0 4px 15px rgba(0,0,0,0.5);
}

:global(.dark) .highlight {
  color: #A1887F;
}

:global(.dark) .scanner-btn {
  background: #2D2D2D;
  box-shadow: 0 8px 25px rgba(0,0,0,0.6);
  border: 2px solid #444444;
}
:global(.dark) .scanner-label {
  background: #2D2D2D;
  color: #D7CCC8;
}

:global(.dark) .custom-bottom-nav {
  background-color: #1A1A1A;
  border-top: 1px solid #333333;
  box-shadow: 0 -5px 20px rgba(0,0,0,0.4);
}
:global(.dark) .nav-item {
  color: #757575;
}
:global(.dark) .nav-item.active {
  color: #D7CCC8;
}
</style>