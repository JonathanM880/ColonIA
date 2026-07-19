import { ref, computed } from 'vue';

type Language = 'es' | 'en';

const currentLanguage = ref<Language>('es');

const translations = {
  es: {
    // Config
    configTitle: 'Configuración',
    configSubtitle: 'Ajustes y preferencias de la aplicación',
    general: 'General',
    darkMode: 'Modo Oscuro',
    language: 'Idioma',
    userGuide: 'Guía de Uso',
    information: 'Información',
    aboutProject: 'Sobre el Proyecto',
    termsPrivacy: 'Términos y Privacidad',
    account: 'Cuenta',
    deleteAccount: 'Eliminar Cuenta',
    spanish: 'Español',
    english: 'English',
    // Info
    infoTitle: 'San Francisco de Quito',
    infoText1: 'El conjunto arquitectónico de San Francisco es una de las joyas de la América colonial. Su construcción comenzó a los pocos días de la fundación de Quito en 1534.',
    infoText2: 'Conocido como el "Escorial de los Andes", alberga tesoros invaluables de la Escuela Quiteña, mezclando estilos mudéjar, renacentista y barroco.',
    // Map
    mapTitle: 'Mapa del Centro Histórico',
    mapSubtitle: 'Ubica San Francisco y otros puntos turísticos.',
    // Catalog
    catalogTitle: 'Catálogo Colonial',
    catalogSubtitle: 'Explora esculturas y detalles arquitectónicos.',
    cupulas: 'Cúpulas',
    altares: 'Altares',
    esculturas: 'Esculturas',
    arcos: 'Arcos',
    // Catalog Detail
    cupulasTitle: 'Cúpulas de la Iglesia de San Francisco de Quito',
    cupulasContent: '• Elementos arquitectónicos que combinan función estructural, simbolismo religioso y expresión artística colonial.\n• Permiten cubrir grandes espacios interiores mediante superficies curvas que distribuyen las cargas hacia los muros y soportes.\n• Demuestran el conocimiento técnico alcanzado por los constructores durante el periodo colonial.\n\n• **Influencia Renacentista:** Su diseño está relacionado con el Renacimiento europeo, que promovía la proporción, el equilibrio geométrico y la armonía arquitectónica.\n• Estas ideas llegaron a América mediante tratados de arquitectura y fueron adaptadas por maestros locales.\n\n• **Influencia Barroca:** Transformó la decoración incorporando mayor ornamentación, juegos de luz y una intención más expresiva.\n• Buscaban generar una experiencia visual donde el visitante sintiera grandeza y conexión espiritual.\n\n• **Integración Decorativa:** Se combinan con pinturas, relieves, detalles vegetales y ornamentación dorada.\n• Muestran influencia del arte mudéjar mediante patrones geométricos y composiciones repetitivas.\n\n• **Ejemplo Representativo:** La cúpula sobre el área del crucero genera un punto visual central.\n• Demuestra cómo la arquitectura colonial utilizaba forma y ornamentación para dirigir la atención.',
    altaresTitle: 'Altares de la Iglesia de San Francisco de Quito',
    altaresContent: '• Constituyen una de las expresiones más importantes del arte barroco colonial quiteño.\n• Reúnen arquitectura, escultura y pintura en composiciones monumentales.\n• Diseñados para transmitir mensajes religiosos y culturales.\n\n• **Estilo Barroco:** Caracterizado por riqueza ornamental, movimiento visual y elementos decorativos impactantes.\n• Los retablos presentan columnas decoradas, relieves, figuras religiosas y abundantes detalles.\n\n• **Técnica del Pan de Oro:** Uso de madera tallada cubierta con pan de oro.\n• Creaba superficies brillantes que reflejaban la luz del templo, simbolizando la presencia divina.\n• La combinación de oro, esculturas y arquitectura convierte los altares en obras integrales.\n\n• **Escuela Quiteña:** Fuerte influencia del movimiento artístico quiteño colonial.\n• Los artistas locales adaptaron modelos europeos con técnicas propias y sensibilidad andina.\n\n• **Ejemplos Destacados:** Retablos dedicados a San Francisco de Asís y San Antonio.\n• Muestran tallas doradas, esculturas religiosas y composición barroca con múltiples niveles decorativos.',
    esculturasTitle: 'Esculturas de la Iglesia de San Francisco de Quito',
    esculturasContent: '• Representan una de las mayores expresiones del arte colonial ecuatoriano.\n• Creadas para representar personajes religiosos de manera cercana y comprensible.\n• Utilizan técnicas que transmiten realismo y emoción.\n\n• **Influencia Barroca Europea:** Importancia otorgada a la expresión de sentimientos.\n• Los escultores representaban gestos, miradas y posiciones corporales para comunicar emociones.\n• Transmitían dolor, serenidad, sacrificio o devoción.\n\n• **Técnicas de la Escuela Quiteña:** Artistas locales reinterpretaron influencias europeas.\n• **Encarnado:** Procedimiento para pintar partes visibles del cuerpo simulando piel humana.\n• **Policromía:** Aplicación de color para agregar detalles y realismo a las figuras.\n\n• **Adaptación Cultural:** Combinan modelos religiosos europeos con características del arte quiteño.\n• La vestimenta, rostros y detalles reflejan la adaptación de artistas indígenas y mestizos.\n\n• **Ejemplo Destacado:** Esculturas religiosas en retablos y capillas interiores.\n• Santos y figuras marianas representadas con gran detalle.\n• Muestran la combinación entre técnicas europeas e interpretación quiteña.',
    arcosTitle: 'Arcos de la Iglesia de San Francisco de Quito',
    arcosContent: '• Elementos fundamentales que cumplen funciones estructurales y decorativas.\n• Su forma distribuye el peso de la construcción.\n• La repetición crea sensación de orden, profundidad y equilibrio visual.\n\n• **Arco de Medio Punto:** Elemento asociado a la influencia renacentista europea.\n• Utiliza forma semicircular para distribución eficiente de cargas.\n• Genera espacios amplios dentro de edificios religiosos.\n\n• **Adaptación Colonial:** Constructores americanos incorporaron materiales locales y nuevas formas decorativas.\n• En San Francisco muestran combinación entre técnicas europeas e interpretación quiteña.\n\n• **Claustros del Convento:** Galerías formadas por series de arcos sobre columnas.\n• La repetición crea corredores con ritmo visual.\n• Refleja la tradición de los monasterios europeos.\n\n• **Influencia Mudéjar:** Elementos decorativos con patrones geométricos y detalles ornamentales.\n• Esta mezcla de estilos muestra la evolución de la arquitectura colonial quiteña.\n\n• **Unión entre Ingeniería y Arte:** Demuestran cómo un elemento constructivo se convierte en pieza de identidad histórica y estética.',
    // User Guide
    userGuideTitle: 'Guía de Uso',
    userGuideSubtitle: 'Cómo usar el escáner',
    userGuideStep1: 'Abre la cámara desde la pestaña principal del escáner',
    userGuideStep2: 'Apunta la cámara hacia elementos arquitectónicos de la Iglesia de San Francisco',
    userGuideStep3: 'Presiona el botón de captura para tomar una fotografía',
    userGuideStep4: 'La IA analizará la imagen y te proporcionará información detallada',
    userGuideStep5: 'Explora el catálogo para aprender más sobre cúpulas, altares, esculturas y arcos',
    userGuideTip: 'Para mejores resultados, asegúrate de tener buena iluminación y enfoca bien el elemento arquitectónico.',
    // About Project
    aboutTitle: 'Sobre el Proyecto',
    aboutDescription: 'ColonIA es una aplicación móvil diseñada para preservar y difundir el patrimonio arquitectónico colonial de Quito, utilizando inteligencia artificial para identificar y proporcionar información detallada sobre elementos históricos.',
    aboutTech: 'Tecnología',
    aboutTech1: 'Vue 3 + TypeScript',
    aboutTech2: 'Ionic Framework',
    aboutTech3: 'Capacitor',
    aboutTech4: 'Supabase (Autenticación)',
    aboutTech5: 'Inteligencia Artificial para reconocimiento de imágenes',
    aboutCredits: 'Créditos',
    aboutCreditsText: 'Desarrollo realizado con el objetivo de promover la cultura y el patrimonio histórico de Ecuador.',
    aboutVersion: 'Versión 1.0.0',
    // Terms
    termsTitle: 'Términos y Privacidad',
    termsServiceTitle: 'Términos de Servicio',
    termsServiceText: 'Al utilizar la aplicación ColonIA, aceptas los siguientes términos y condiciones. Esta aplicación está diseñada exclusivamente con fines educativos y de preservación del patrimonio cultural.',
    termsUsageTitle: 'Uso de la Aplicación',
    termsUsageText: 'ColonIA permite a los usuarios escanear elementos arquitectónicos y recibir información generada por inteligencia artificial. El contenido proporcionado es informativo y puede no ser completamente preciso en todos los casos.',
    termsPrivacyTitle: 'Privacidad de Datos',
    termsPrivacyText: 'Respetamos tu privacidad. Los datos personales se almacenan de forma segura a través de Supabase. Las imágenes capturadas pueden ser procesadas por servicios de IA para proporcionar información, pero no se comparten con terceros sin tu consentimiento explícito.',
    termsIntellectualTitle: 'Propiedad Intelectual',
    termsIntellectualText: 'El contenido histórico y arquitectónico presentado en esta aplicación es de carácter cultural y educativo. Las fotografías capturadas por los usuarios son de su propiedad.',
    termsLiabilityTitle: 'Limitación de Responsabilidad',
    termsLiabilityText: 'ColonIA no se responsabiliza por el uso indebido de la información proporcionada. La aplicación se ofrece "tal cual" sin garantías de ningún tipo.',
    termsContactText: 'Para cualquier pregunta o concernimiento relacionado con estos términos, por favor contacta a través de los canales oficiales de soporte.',
    termsAcceptText: 'Al continuar utilizando esta aplicación, aceptas estos términos y condiciones.'
  },
  en: {
    // Config
    configTitle: 'Settings',
    configSubtitle: 'Application settings and preferences',
    general: 'General',
    darkMode: 'Dark Mode',
    language: 'Language',
    userGuide: 'User Guide',
    information: 'Information',
    aboutProject: 'About Project',
    termsPrivacy: 'Terms and Privacy',
    account: 'Account',
    deleteAccount: 'Delete Account',
    spanish: 'Español',
    english: 'English',
    // Info
    infoTitle: 'San Francisco de Quito',
    infoText1: 'The architectural complex of San Francisco is one of the jewels of colonial America. Its construction began just a few days after the founding of Quito in 1534.',
    infoText2: 'Known as the "Escorial of the Andes", it houses invaluable treasures of the Quito School, blending Mudéjar, Renaissance, and Baroque styles.',
    // Map
    mapTitle: 'Historic Center Map',
    mapSubtitle: 'Locate San Francisco and other tourist attractions.',
    // Catalog
    catalogTitle: 'Colonial Catalog',
    catalogSubtitle: 'Explore sculptures and architectural details.',
    cupulas: 'Domes',
    altares: 'Altars',
    esculturas: 'Sculptures',
    arcos: 'Arches',
    // Catalog Detail
    cupulasTitle: 'Domes of the Church of San Francisco de Quito',
    cupulasContent: '• Architectural elements combining structural function, religious symbolism, and colonial artistic expression.\n• Allow covering large interior spaces through curved surfaces that distribute loads toward walls and supports.\n• Demonstrate the technical knowledge achieved by builders during the colonial period.\n\n• **Renaissance Influence:** Their design relates to the European Renaissance, promoting proportion, geometric balance, and architectural harmony.\n• These ideas reached America through architectural treatises and were adapted by local masters.\n\n• **Baroque Influence:** Transformed decoration incorporating greater ornamentation, light games, and more expressive intention.\n• Sought to generate a visual experience where visitors felt grandeur and spiritual connection.\n\n• **Decorative Integration:** Combine with paintings, reliefs, vegetal details, and golden ornamentation.\n• Show Mudéjar art influence through geometric patterns and repetitive compositions.\n\n• **Representative Example:** The dome over the crossing area generates a central visual point.\n• Demonstrates how colonial architecture used form and ornamentation to direct attention.',
    altaresTitle: 'Altars of the Church of San Francisco de Quito',
    altaresContent: '• Constitute one of the most important expressions of Quito colonial Baroque art.\n• Bring together architecture, sculpture, and painting in monumental compositions.\n• Designed to transmit religious and cultural messages.\n\n• **Baroque Style:** Characterized by ornamental richness, visual movement, and impactful decorative elements.\n• Baroque altarpieces present decorated columns, reliefs, religious figures, and abundant details.\n\n• **Gold Leaf Technique:** Use of carved wood covered with gold leaf.\n• Created bright surfaces reflecting temple light, symbolizing divine presence.\n• The combination of gold, sculptures, and architecture turns altars into integral works.\n\n• **Quito School:** Strong influence from the Quito colonial artistic movement.\n• Local artists adapted European models with their own techniques and Andean sensibility.\n\n• **Prominent Examples:** Altarpieces dedicated to Saint Francis of Assisi and Saint Anthony.\n• Show golden carvings, religious sculptures, and Baroque composition with multiple decorative levels.',
    esculturasTitle: 'Sculptures of the Church of San Francisco de Quito',
    esculturasContent: '• Represent one of the greatest expressions of Ecuadorian colonial art.\n• Created to represent religious characters in a close and understandable way for the faithful.\n• Use techniques that transmit realism and emotion.\n\n• **European Baroque Influence:** Importance given to the expression of feelings.\n• Sculptors represented gestures, looks, and body positions to communicate emotions.\n• Conveyed pain, serenity, sacrifice, or devotion.\n\n• **Quito School Techniques:** Local artists reinterpreted European influences.\n• **Encarnado:** Procedure for painting visible body parts simulating human skin.\n• **Polychromy:** Application of color to add details and realism to figures.\n\n• **Cultural Adaptation:** Combine European religious models with Quito art characteristics.\n• Clothing, faces, and decorative details reflect adaptation by indigenous and mestizo artists.\n\n• **Prominent Example:** Religious sculptures in altarpieces and interior chapels.\n• Saints and Marian figures represented in great detail.\n• Show the combination between European techniques and Quito artistic interpretation.',
    arcosTitle: 'Arches of the Church of San Francisco de Quito',
    arcosContent: '• Fundamental elements fulfilling structural and decorative functions.\n• Their shape distributes the weight of the construction.\n• Repetition creates sensation of order, depth, and visual balance.\n\n• **Semicircular Arch:** Element associated with European Renaissance influence.\n• Uses semicircular shape for efficient load distribution.\n• Generates ample spaces within religious buildings.\n\n• **Colonial Adaptation:** American builders incorporated local materials and new decorative forms.\n• In San Francisco, show combination between European techniques and Quito interpretation.\n\n• **Convent Cloisters:** Galleries formed by series of arches on columns.\n• Repetition creates corridors with visual rhythm.\n• Reflects the tradition of European monasteries.\n\n• **Mudéjar Influence:** Decorative elements with geometric patterns and ornamental details.\n• This mixture of styles shows the evolution of Quito colonial architecture.\n\n• **Union between Engineering and Art:** Demonstrates how a constructive element becomes a piece of historical and aesthetic identity.',
    // User Guide
    userGuideTitle: 'User Guide',
    userGuideSubtitle: 'How to use the scanner',
    userGuideStep1: 'Open the camera from the main scanner tab',
    userGuideStep2: 'Point the camera at architectural elements of the Church of San Francisco',
    userGuideStep3: 'Press the capture button to take a photograph',
    userGuideStep4: 'The AI will analyze the image and provide you with detailed information',
    userGuideStep5: 'Explore the catalog to learn more about domes, altars, sculptures, and arches',
    userGuideTip: 'For best results, ensure you have good lighting and focus well on the architectural element.',
    // About Project
    aboutTitle: 'About Project',
    aboutDescription: 'ColonIA is a mobile application designed to preserve and disseminate the colonial architectural heritage of Quito, using artificial intelligence to identify and provide detailed information about historical elements.',
    aboutTech: 'Technology',
    aboutTech1: 'Vue 3 + TypeScript',
    aboutTech2: 'Ionic Framework',
    aboutTech3: 'Capacitor',
    aboutTech4: 'Supabase (Authentication)',
    aboutTech5: 'Artificial Intelligence for image recognition',
    aboutCredits: 'Credits',
    aboutCreditsText: 'Development carried out with the objective of promoting culture and Ecuador\'s historical heritage.',
    aboutVersion: 'Version 1.0.0',
    // Terms
    termsTitle: 'Terms and Privacy',
    termsServiceTitle: 'Terms of Service',
    termsServiceText: 'By using the ColonIA application, you accept the following terms and conditions. This application is designed exclusively for educational and cultural heritage preservation purposes.',
    termsUsageTitle: 'Application Usage',
    termsUsageText: 'ColonIA allows users to scan architectural elements and receive information generated by artificial intelligence. The content provided is informative and may not be completely accurate in all cases.',
    termsPrivacyTitle: 'Data Privacy',
    termsPrivacyText: 'We respect your privacy. Personal data is stored securely through Supabase. Captured images may be processed by AI services to provide information, but are not shared with third parties without your explicit consent.',
    termsIntellectualTitle: 'Intellectual Property',
    termsIntellectualText: 'The historical and architectural content presented in this application is cultural and educational in nature. Photographs captured by users are their property.',
    termsLiabilityTitle: 'Limitation of Liability',
    termsLiabilityText: 'ColonIA is not responsible for misuse of the information provided. The application is offered "as is" without warranties of any kind.',
    termsContactText: 'For any questions or concerns related to these terms, please contact through official support channels.',
    termsAcceptText: 'By continuing to use this application, you accept these terms and conditions.'
  }
};

export function useLanguage() {
  const language = computed(() => currentLanguage.value);
  const t = computed(() => translations[currentLanguage.value]);

  const setLanguage = (lang: Language) => {
    currentLanguage.value = lang;
  };

  const toggleLanguage = () => {
    currentLanguage.value = currentLanguage.value === 'es' ? 'en' : 'es';
  };

  return {
    language,
    t,
    setLanguage,
    toggleLanguage
  };
}
