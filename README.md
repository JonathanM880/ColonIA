# 🏛️ ColonIA - Inteligencia Artificial para el Patrimonio Cultural

<div align="center">
  <img src="https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D" alt="Vue.js" />
  <img src="https://img.shields.io/badge/Ionic-3880FF?style=for-the-badge&logo=ionic&logoColor=white" alt="Ionic" />
  <img src="https://img.shields.io/badge/Capacitor-119EFF?style=for-the-badge&logo=Capacitor&logoColor=white" alt="Capacitor" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white" alt="OpenAI" />
</div>

<br>

**ColonIA** es una aplicación móvil interactiva desarrollada como una herramienta educativa de bolsillo para la identificación y exploración de la arquitectura colonial (Escuela Quiteña). Utilizando **Visión Computacional** y **Modelos de Lenguaje Generativo**, el aplicativo permite a los turistas escanear elementos arquitectónicos y recibir descripciones históricas precisas en tiempo real.

## ✨ Características Principales

- 📸 **Escáner Inteligente:** Toma fotografías desde el dispositivo y envíalas a nuestro modelo de IA (basado en transfer learning y GPT-4o) para clasificar elementos arquitectónicos (Barroco, Manierista, Mudéjar).
- 🗺️ **Mapa Offline:** Geolocalización de puntos de interés utilizando Leaflet y OpenStreetMap (sin consumo de cuotas de API de mapas).
- 📚 **Catálogo Interactivo:** Biblioteca digital integrada con información visual y descriptiva sobre cúpulas, altares, esculturas y arcos de la Iglesia de San Francisco.
- 👤 **Gestión de Usuarios:** Sistema de registro, autenticación y perfiles con subida de avatares, respaldado por Supabase.
- 🌙 **Diseño Premium y Dark Mode:** Interfaz de usuario diseñada bajo el paradigma de *Glassmorphism* con soporte total nativo para modo oscuro, garantizando el confort visual en entornos de baja iluminación como las iglesias.

## 🛠️ Stack Tecnológico

- **Frontend:** Vue.js 3 (Composition API) + Ionic Framework
- **Móvil (Hardware):** Capacitor (Cámara, File System)
- **Backend & Auth:** Supabase (PostgreSQL, Storage, Auth)
- **Inteligencia Artificial:** OpenAI API vía Azure
- **Mapas:** Leaflet.js

## 🚀 Instalación y Desarrollo Local

1. Clona este repositorio:
```bash
git clone https://github.com/tu-usuario/patrimonio-app.git
cd patrimonio-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura tus variables de entorno creando un archivo `.env` en la raíz (añade tu token de Azure/OpenAI):
```env
VITE_GITHUB_TOKEN=tu_token_aqui
```

4. Ejecuta el servidor de desarrollo local:
```bash
npm run dev
```

5. Para compilar a móvil (Android):
```bash
npm run build
npx cap sync android
npx cap open android
```

## 📜 Licencia

Este proyecto fue desarrollado con fines de investigación académica.
