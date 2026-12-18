import { readerCopy } from "./guidance-reader";
// Shared reviewed wording: compact summaries for cards/lists, full text for detailed sections.
const reviewedRightsCopy = {
  "phoneDetail": "El acceso al teléfono, los horarios y el número de llamadas varían según el estado y el centro. El acceso a un abogado está protegido, pero no siempre se realiza por teléfono. Pregunte al personal cómo contactar a su abogado y organizar una llamada legal confidencial.",
  "callsDetail": "Las llamadas ordinarias desde la cárcel pueden grabarse o supervisarse y usarse como prueba. Las comunicaciones confidenciales con un abogado pueden estar protegidas por el secreto profesional, pero llamar a un abogado no convierte por sí solo una línea en privada. Pregunte a su abogado y al centro cómo usar el canal confidencial designado antes de hablar del caso.",
  "pleaDetail": "Las declaraciones habituales incluyen culpable y no culpable; algunos tribunales permiten no disputar los cargos. Algunas jurisdicciones también reconocen no culpable por razón de inimputabilidad por trastorno mental como declaración separada, con requisitos especiales. Las opciones y sus consecuencias dependen de la jurisdicción y del caso. Un abogado puede explicarlas antes de que presente una declaración.",
  "phoneShort": "Pregunte cómo contactar confidencialmente a su abogado; las reglas telefónicas varían.",
  "callsShort": "Las llamadas ordinarias pueden grabarse. Pregunte cómo organizar una llamada confidencial con su abogado.",
  "pleaShort": "Las opciones de declaración varían. Pida a un abogado que se las explique antes de declarar.",
  "timingShort": "Pregunte cuándo verá a un juez; el plazo varía según el estado y su situación de custodia.",
  "californiaDetail": "El Código Penal de California § 851.5 establece al menos tres llamadas completadas inmediatamente después del registro y, salvo que sea físicamente imposible, dentro de las tres horas posteriores al arresto. Otros estados y centros tienen reglas diferentes. Pregunte cómo contactar confidencialmente a su abogado."
};

export default {
  translation: {
  design: {
    letterHeadline: "Encuentre las palabras que necesita.",
    letterDescription: "Elija un propósito y cómo recibir la respuesta; luego copie o imprima una plantilla neutral.",

    summaryHeadline: "Comprenda el documento que tiene delante.",
    summaryDescription: "Convierta un documento en un resumen en lenguaje sencillo, con detalles importantes que debe comprobar en el original.",
    beforeSharing: "Antes de compartir",
    aiSharingNotice: "Esta es una herramienta de IA, no un abogado. La información que comparta no está protegida por el privilegio abogado-cliente.",
    summaryRelated: "Recursos relacionados",
    summaryLegalHelp: "Buscar ayuda legal",
    summaryExplainers: "Explorar explicaciones de documentos",
    summaryAllResources: "Todos los recursos",

    chatAnswers: "Sus respuestas",
    chatReplying: "Preparando la siguiente pregunta",
    chatOptionalSkipped: "No se agregó información opcional",
    chatChargesUnknown: "No sé qué cargos enfrento",
    chatSelectedCharge: "Cargo seleccionado",

    guidanceUrgencyUrgent: "Urgente",
    guidanceUrgencyHigh: "Prioridad alta",
    guidanceUrgencyMedium: "Prioridad media",
    guidanceUrgencyLow: "Prioridad baja",
    guidanceUrgencyGeneral: "Prioridad",

    guidanceRoadmapTitle: "Hoja de ruta del caso: {{jurisdiction}}",
    ...readerCopy.es,
    guidanceChargeTitle: "Orientación: {{name}} en {{jurisdiction}}",

    guidanceSections: "Secciones de la guía",
    guidanceOverview: "Resumen",
    guidanceRights: "Sus derechos",
    guidanceResources: "Recursos",

    caseHeading: "Comprenda su caso. Prepárese para lo que sigue.",
    caseChooseOne: "Elija una opción para continuar.",
    caseOption: "Opción {{number}}",

    urgentHome: "Volver a la página principal",
    urgentOpenPage: "Abrir esta guía como página completa",
    urgentAll: "Todas las situaciones urgentes",
    urgentArrestTitle: "¿Le arrestaron o está bajo custodia?",
    urgentChargedTitle: "¿Le acusaron y quedó en libertad? Prepárese para ir a la corte.",
    urgentFamilyTitle: "¿Arrestaron a alguien que conoce?",

      immigrationStart: 'Puntos de partida de inmigración',
      guideContents: 'En esta guía',
      yourState: 'Tu estado',
      allStates: 'Todos los estados (general)',
  "timelineNav": "Cronología del caso",
  "documentsNav": "Biblioteca de documentos",
  "summarizerNav": "Resumidor de documentos",
  "letterNav": "Generador de cartas",
  "advocateNav": "Recursos para defensores",
  "attorneyNav": "Herramientas para abogados",
  "eyebrow": "Recursos de justicia penal e inmigración",
  "headline": "¿Le arrestaron? ¿Enfrenta cargos?",
  "start": "Empiece aquí.",
  "intro": "Información gratuita y en lenguaje claro sobre casos penales e inmigración para usted y quienes le apoyan. Conozca sus derechos, explore los siguientes pasos y encuentre ayuda legal.",
  "urgent": "¿Necesita ayuda urgente?",
  "urgentContext": "Para un arresto o encuentro con las autoridades que está ocurriendo ahora.",
  "how": "Cómo usar este sitio",
  "paths": "¿Qué le trae aquí?",
  "arrest": "Arrestaron a alguien",
  "arrestDesc": "Empiece con la guía de las primeras 24 horas.",
  "case": "Quiero entender un caso penal",
  "caseDesc": "Explore la orientación sobre casos y qué esperar.",
  "immigration": "Necesito información de inmigración",
  "immigrationDesc": "Información sobre encuentros, detención y ayuda legal.",
  "support": "Necesito ayuda fuera del caso",
  "supportDesc": "Vivienda, trabajo, familia y apoyo práctico.",
  "browse": "Explorar todos los recursos",
  "resources": "Recursos",
  "all": "Todos los recursos",
  "help": "Encontrar ayuda legal",
  "life": "Apoyo para la vida y la familia",
  "caseNav": "Orientación sobre casos",
  "immigrationNav": "Inmigración",
  "helpGroup": "Ayuda legal y apoyo diario",
  "toolsGroup": "Herramientas e información legal",
  "advocatesGroup": "Para defensores y abogados",
  "mission": "Misión",
  "privacy": "Privacidad",
  "developers": "Desarrolladores",
  "menu": "Menú",
  "language": "Idioma",
  "dark": "Cambiar al modo oscuro",
  "light": "Cambiar al modo claro"
},
  "header": {
    "title": "Defensor Público IA",
    "subtitle": "Orientación Legal Gratuita e Información sobre sus Derechos",
    "menu": {
      "getHelp": "Obtener Ayuda",
      "getHelpDesc": "Chatea con nuestra IA para orientación legal personalizada",
      "knowRights": "Conozca sus Derechos",
      "knowRightsDesc": "Aprenda sobre sus protecciones constitucionales",
      "documentLibrary": "Biblioteca de Documentos",
      "documentLibraryDesc": "Entienda los documentos legales de su caso",
      "findResources": "Encontrar Recursos",
      "findResourcesDesc": "Localice tribunales, defensores públicos y ayuda legal",
      "attorneyTools": "Herramientas para Abogados",
      "attorneyToolsDesc": "Redacción de documentos para profesionales legales",
      "friendsFamily": "Para Familias",
      "friendsFamilyDesc": "Guía de apoyo si un familiar fue acusado o detenido",
      "familySection": "Para Familias y Amigos"
    },
    "nav": {
      "first24Hours": "Las Primeras 24 Horas",
      "support": "Vida y Familia",
      "caseGuidance": "Obtener Orientación",
      "immigration": "Inmigración",
      "explore": "Explorar"
    },
    "dropdown": {
      "guidance": {
        "personalized": "Hoja de Ruta del Caso",
        "personalizedDesc": "Resumen en lenguaje claro de lo que puede esperar según sus cargos y estado",
        "chat": "Chat con IA",
        "chatDesc": "Conversación abierta con nuestro asistente de IA",
        "summarizer": "Resumidor de Documentos",
        "summarizerDesc": "Entienda los documentos legales de su caso"
      },
      "immigration": {
        "general": "Información General",
        "generalDesc": "Descripción general de derechos y recursos migratorios",
        "situational": "Guías por Situación",
        "situationalDesc": "Encuentros con ICE, redadas, detención y más",
        "rights": "Conozca Sus Derechos",
        "rightsDesc": "Sus derechos independientemente del estatus migratorio",
        "detained": "Localizar a una Persona Detenida",
        "detainedDesc": "Encontrar a alguien bajo custodia de ICE",
        "lawyer": "Encontrar un Abogado",
        "lawyerDesc": "Representación legal en inmigración",
        "afterDeportation": "Después de la Deportación",
        "afterDeportationDesc": "Ayuda para familias en ambos lados de una orden de remoción"
      },
      "support": {
        "resources": "Recursos de Apoyo",
        "resourcesDesc": "Vivienda, empleo, finanzas, salud mental y más",
        "friendsFamily": "Amigos y Familia",
        "friendsFamilyDesc": "Ayuda a alguien que fue arrestado"
      }
    },
    "mobile": {
      "navigate": "Navegar",
      "more": "Más"
    },
    "language": "Idioma",
    "theme": "Tema",
    "mobileMenu": "Menú",
    "darkMode": "Modo Oscuro",
    "lightMode": "Modo Claro"
  },
  "navigation": {
    "home": "Inicio",
    "mobileLabel": "Navegación móvil",
    "breadcrumbLabel": "Ruta de navegación",
    "groups": {
      "case": "Entender su caso",
      "help": "Encontrar ayuda",
      "trust": "Fuentes y recursos"
    },
    "browseAll": "Ver todos los recursos",
    "mobile": {
      "urgent": "Primeras 24 h",
      "roadmap": "Ruta del caso",
      "stage": "Etapa del caso",
      "legalHelp": "Ayuda legal"
    },
    "intents": {
      "urgent": { "label": "Las Primeras 24 Horas", "description": "Qué hacer después de un arresto o antes de un plazo judicial urgente" },
      "roadmap": { "label": "Hoja de Ruta del Caso", "description": "Obtenga un plan claro según su cargo, estado y etapa del caso" },
      "charges": { "label": "Entender los cargos", "description": "Comience con su cargo y conozca lo que puede significar" },
      "legalHelp": { "label": "Encontrar un abogado o recursos", "description": "Encuentre defensores públicos, ayuda legal, tribunales y apoyo" },
      "stage": { "label": "Entender una etapa del caso", "description": "Vea qué sucede desde el arresto hasta la sentencia" },
      "sources": { "label": "Verificar las fuentes", "description": "Revise de dónde proviene la información y sus limitaciones" }
    }
  },
  "home": {
    "hero": {
      "headlinePart1": "¿Arrestado? ¿Enfrentando cargos?",
      "headlinePart3": "Comience aquí.",
      "subtitle": "Orientación legal gratuita en lenguaje claro para acusados, familias y sus defensores, en los 50 estados, en inglés, español y chino.",
      "primaryCta": "Obtener Ayuda Inmediata",
      "secondaryCta": "Ver Todos los Recursos"
    },
    "features": {
      "heading": "La mayoría de las personas enfrentan los momentos más difíciles antes de ver a un abogado.",
      "card1Title": "Las primeras 24 horas",
      "card1Desc": "Las audiencias de fianza, los plazos de acusación formal y su derecho al silencio suceden antes de que la mayoría sepa qué esperar. Conózcalos con anticipación.",
      "card2Title": "Más que solo el caso",
      "card2Desc": "Un arresto puede afectar la vivienda, el empleo, los hijos y los beneficios, a menudo en cuestión de días, sin importar el resultado. Sepa qué está en riesgo ahora.",
      "card3Title": "Disponible en inglés, español y chino",
      "card3Desc": "La información legal no debería requerir un traductor. Cada página de este sitio está disponible en tres idiomas."
    },
    "trust": {
      "title": "Lo Que Defendemos",
      "freeTitle": "Siempre Gratuito",
      "freeDesc": "Entender sus derechos no debería costar dinero. OpenDefender es gratuito para cualquiera que lo necesite.",
      "privacyTitle": "Privacidad Protegida",
      "privacyDesc": "Una cookie de 6 horas y registros temporales en memoria respaldan el servicio. Consulte la Política de Privacidad.",
      "earlyKnowledgeTitle": "Conocimiento Temprano, Mejores Resultados",
      "earlyKnowledgeDesc": "La investigación muestra que el acceso temprano a información legal conduce a mejores resultados. Las condiciones de fianza, los cargos y el interrogatorio policial ocurren antes de que la mayoría consulten a un abogado. Existimos para cerrar esa brecha.",
      "multilingualTitle": "Disponible en Su Idioma",
      "multilingualDesc": "Inglés, español y chino. Entender sus derechos nunca debería requerir un traductor."
    },
    "paths": {
      "searchPlaceholder": "Buscar cargos, temas y páginas del sitio."
    },
    "doors": {
      "sectionLabel": "¿Dónde quiere comenzar?",
      "door1": {
        "badge": "Alguien Acaba de Ser Arrestado",
        "headline": "Las primeras horas importan más",
        "desc": "Orientación paso a paso desde el momento del arresto hasta la fianza, la primera llamada telefónica y lo que puede esperar en la audiencia.",
        "cta": "Comenzar Aquí",
        "link1": "Localizar a una persona detenida",
        "link2": "Preparación para la audiencia de fianza",
        "link3": "¿Qué está en riesgo ahora?"
      },
      "door2": {
        "badge": "Me Han Acusado o Me Han Liberado",
        "headline": "Entienda qué viene después",
        "desc": "Orientación en lenguaje claro sobre sus cargos, sus derechos y cada etapa del proceso desde la audiencia hasta la sentencia.",
        "cta": "Obtener Orientación del Caso",
        "link1": "Conozca sus derechos",
        "link2": "Cronología completa del caso",
        "link3": "Verificador de consecuencias colaterales"
      },
      "door3": {
        "badge": "Vida Afectada por un Arresto",
        "headline": "Proteja lo que más importa",
        "desc": "Un arresto afecta más que el caso. La vivienda, el empleo, los hijos y los beneficios pueden estar en riesgo en cuestión de días. Encuentre apoyo antes de que todo se desmorone.",
        "cta": "Apoyo de Vida y Familia",
        "link1": "Estabilidad de vivienda",
        "link2": "Derechos laborales",
        "link3": "Hijos y cuidado infantil"
      }
    },
    "secondary": {
      "title": "También disponible",
      "immigration": {
        "title": "Derechos de Inmigración",
        "desc": "Derechos durante encuentros con ICE para todos en EE.UU.",
        "cta": "Conozca Sus Derechos"
      },
      "reentry": {
        "title": "¿Ya Tiene Antecedentes Penales?",
        "desc": "Elimine o selle condenas anteriores, conozca sus derechos frente a verificaciones de antecedentes, y encuentre apoyo de reinserción para vivienda, empleo y beneficios.",
        "cta": "Reinserción y Limpieza de Antecedentes"
      },
      "findHelp": {
        "title": "Encontrar Ayuda Legal",
        "desc": "Defensores públicos, asistencia legal y recursos judiciales cerca de usted.",
        "cta": "Buscar Directorio"
      },
      "lifeSupport": {
        "title": "Para Defensores y Defensores Públicos",
        "desc": "Listas de verificación de admisión, herramientas de mitigación y recursos para trabajadores de casos y defensores.",
        "cta": "Abrir Centro de Defensores"
      }
    },
    "stats": {
      "label1": "idiomas",
      "label2": "jurisdicciones",
      "label3": "costo",
      "badge1": "Gratis · Siempre",
      "badge2": "Privacidad primero",
      "badge3": "EN / ES / ZH"
    },
    "urgentHelp": {
      "modalTitle": "Situación Legal Urgente",
      "arrestWarning": "Si está siendo arrestado AHORA MISMO:",
      "arrestWarningText": "Tiene derecho a permanecer en silencio y derecho a un abogado. Ejerza estos derechos inmediatamente.",
      "immediateActions": "Acciones Inmediatas:",
      "stayCalmTitle": "Mantenga la Calma",
      "stayCalmText": "La resistencia física, incluso a un arresto ilegal, puede ponerle en peligro físico y resultar en cargos adicionales. Mantener las manos visibles y permanecer calmado durante el encuentro es más seguro y preserva opciones para un desafío legal posterior.",
      "assertRightsTitle": "Invoque Sus Derechos",
      "assertRightsText1": "Para invocar su derecho al silencio y a un abogado, diga claramente: \"Quiero quedarme en silencio. Quiero hablar con un abogado.\"",
      "assertRightsText2": "Una vez que lo diga claramente, la policía está obligada por ley a dejar de interrogarle. No necesita explicar ni decir nada más.",
      "noConsentTitle": "Negarse a un Registro",
      "noConsentText": "Negarse claramente a un registro preserva ciertos derechos y protecciones, incluso si la policía realiza el registro de todos modos.",
      "publicDefenderTitle": "Abogado Designado por el Tribunal",
      "publicDefenderText": "Las personas que no pueden pagar un abogado tienen el derecho constitucional a uno sin costo. Este derecho se ejerce típicamente informando al tribunal en la primera comparecencia. El juez entonces organiza el nombramiento antes de que pueda proceder cualquier interrogatorio.",
      "rememberTitle": "Recuerde:",
      "rememberText": "Todo lo que diga puede y será usado en su contra en la corte. La mejor protección es permanecer en silencio hasta tener representación legal.",
      "triageLead": "¿Qué describe mejor su situación ahora mismo?",
      "scenario1Label": "Acabo de ser arrestado o estoy actualmente bajo custodia",
      "scenario1Sub": "Qué hacer en las próximas horas",
      "scenario2Label": "Me han acusado y liberado — tengo una fecha de tribunal próxima",
      "scenario2Sub": "Lo que necesita hacer antes de su primera comparecencia",
      "scenario3Label": "Alguien que conozco fue arrestado y estoy tratando de ayudar",
      "scenario3Sub": "Cómo encontrarlos y qué hacer",
      "scenario4Label": "La policía quiere hablar conmigo / puede que me arresten pronto",
      "scenario4Sub": "Qué hacer antes de que ocurra un arresto",
      "scenario5Label": "Enfrentando autoridades de inmigración ahora mismo",
      "scenario5Sub": "Líneas de emergencia y sus derechos durante encuentros con ICE",
      "back": "← Atrás",
      "chargedSectionTitle": "Antes de su primera fecha de tribunal",
      "chargedStep1Title": "Consiga un abogado antes de comparecer",
      "chargedStep1Body": "Si no puede pagar uno, contacte a la oficina del defensor público en el condado donde fue acusado de inmediato. No vaya a su primera comparecencia sin representación si puede evitarlo.",
      "chargedStep2Title": "Las conversaciones sobre su caso no están protegidas",
      "chargedStep2Body": "Cualquier cosa que diga a amigos, familiares o publique pueden obtenerla los fiscales. Esas personas pueden ser obligadas por ley a testificar sobre lo que usted les dijo.",
      "chargedStep3Title": "Entienda sus condiciones de fianza",
      "chargedStep3Body": "Si fue liberado bajo fianza, lea cada condición con cuidado. Violar cualquier condición, incluso accidentalmente, resulta en re-arresto inmediato.",
      "chargedStep4Title": "No falte a su fecha de tribunal",
      "chargedStep4Body": "Faltar a una audiencia resulta en la emisión de una orden de arresto. Configure múltiples recordatorios.",
      "bailChecklistLabel": "Lista de preparación para la fianza",
      "bailChecklistSub": "Reúna la documentación antes de la audiencia de fianza",
      "chargedLinkLabel": "Ver Hoja de Ruta del Caso",
      "chargedLinkSub": "Orientación personalizada para su situación",
      "familySectionTitle": "Cómo ayudar a alguien que fue arrestado",
      "familyStep1Title": "Averigüe dónde está",
      "familyStep1Body": "Llame a la cárcel del condado o use un localizador de reclusos en línea. Necesitará su nombre legal completo y fecha de nacimiento.",
      "familyStep2Title": "Consígale representación legal",
      "familyStep2Body": "Contacte a un abogado defensor penal o a la oficina del defensor público en el condado donde fue arrestado. Hágalo antes de la audiencia de fianza si es posible.",
      "familyStep3Title": "Aprenda su número de fichaje y los cargos",
      "familyStep3Body": "Lo necesitará para pagar la fianza, contactar a su abogado y estar informado sobre las fechas del tribunal.",
      "familyStep4Title": "Tenga cuidado con lo que dice en las llamadas",
      "familyStep4Body": "Las llamadas de la cárcel se graban. No discuta el caso ni les pida que hagan nada relacionado con el incidente.",
      "familyLink1Label": "Guía Completa para Familias",
      "familyLink1Sub": "Encontrar, contactar y apoyar a alguien bajo custodia",
      "familyLink2Label": "Llamadas desde la Cárcel",
      "familyLink2Sub": "Qué decir y qué evitar",
      "full24HourGuide": "Guía Completa de 24 Horas",
      "full24HourGuideSub": "Paso a paso a través del arresto, fianza y audiencia",
      "jailPhoneCallGuide": "Guía de Llamadas desde la Cárcel",
      "jailPhoneCallGuideSub": "Qué decir, y qué nunca decir"
    },
    "whatWeDo": {
      "title": "Lo Que Hacemos",
      "subtitle": "Defensor Público IA ayuda a las personas a entender sus derechos legales y navegar el sistema de justicia penal.",
      "card1Title": "Orientación Legal con IA",
      "card1Desc": "Obtenga información legal personalizada según su situación específica",
      "card2Title": "Información sobre Derechos",
      "card2Desc": "Aprenda sobre sus derechos constitucionales durante el arresto y procedimientos judiciales",
      "card3Title": "Encuentre Recursos",
      "card3Desc": "Localice defensores públicos, organizaciones de asistencia legal e información judicial"
    },
    "cta": {
      "title": "¿Listo para Comenzar?",
      "subtitle": "Acceda a orientación legal gratuita y recursos adaptados a su situación.",
      "button": "Iniciar Evaluación Legal"
    },
    "knowRights": {
      "title": "Conozca sus Derechos",
      "subtitle": "Entender sus derechos constitucionales es el primer paso para protegerse.",
      "rightToRemainSilent": "Derecho a Permanecer en Silencio",
      "rightToRemainSilentDesc": "No tiene que responder preguntas sin un abogado presente",
      "rightToAttorney": "Derecho a un Abogado",
      "rightToAttorneyDesc": "Tiene derecho a representación legal, incluso si no puede pagarla",
      "rightToFairTrial": "Derecho a un Juicio Justo",
      "rightToFairTrialDesc": "Tiene derecho al debido proceso y a un jurado imparcial",
      "searchWarrantRights": "Protecciones contra Registro e Incautación",
      "searchWarrantRightsDesc": "La policía necesita una orden para registrarle a usted o su propiedad en la mayoría de los casos",
      "selfIncrimination": "Protección contra la Autoincriminación",
      "selfIncriminationDesc": "No puede ser obligado a testificar contra sí mismo",
      "speedyTrial": "Derecho a un Juicio Rápido",
      "speedyTrialDesc": "Tiene derecho a un juicio sin demoras irrazonables",
      "learnMore": "Aprenda Más sobre sus Derechos",
      "showMore": "Mostrar Más",
      "showLess": "Mostrar Menos"
    },
    "dataSources": {
      "title": "Fuentes de Datos",
      "subtitle": "Nuestra información proviene de bases de datos legales confiables y autorizadas.",
      "courtlistener": "API CourtListener",
      "courtlistenerDesc": "8.4M+ opiniones judiciales y expedientes federales del Proyecto Ley Libre",
      "recap": "Archivo RECAP",
      "recapDesc": "Acceso gratuito a registros judiciales federales recopilados de usuarios de PACER",
      "cornell": "Instituto Legal Cornell",
      "cornellDesc": "Constitución de EE.UU., estatutos federales y recursos legales",
      "transparency": {
        "eyebrow": "Transparencia",
        "heading": "Fuentes de datos y metodología",
        "intro": "Un inventario fácil de consultar del contenido legal, práctico y de recursos públicos usado por OpenDefender. Los conteos provienen de los registros mantenidos; un enlace o registro no equivale a verificación legal.",
        "reviewed": "Inventario revisado en agosto de 2026",
        "disclaimer": "Información educativa, no asesoría legal.",
        "limitationsHeading": "Lea esto antes de confiar en un resultado",
        "limitationsIntro": "La cobertura y la confianza varían según el conjunto de datos y el registro. Las etiquetas describen la evidencia, no prometen que una respuesta sea correcta para cada persona o tribunal.",
        "limitations": [
          "Algunos registros y explicaciones de cargos son sintetizados o generales, no estatutos actuales reproducidos literalmente.",
          "Los procedimientos combinan reglas de alta confianza con cinco registros territoriales de confianza media; algunos campos de audiencia preliminar y descubrimiento siguen siendo estimaciones.",
          "Los enlaces de desvío, ayuda legal, detención, consulados y tribunales pueden cambiar. Revisar un enlace no confirma elegibilidad, horarios, admisión ni que un programa siga operando.",
          "Algunas fuentes son de pago, no están disponibles, son locales o dependen de un proveedor externo. Confirme los detalles importantes con una fuente oficial actual y un abogado."
        ],
        "legendHeading": "Cómo leer la confianza",
        "legendIntro": "Estas etiquetas sencillas se asignan al nivel del conjunto de datos. Mixta significa que contiene más de un estándar de evidencia.",
        "skipToInventory": "Ir al inventario de temas",
        "inventoryHeading": "Inventario de temas",
        "inventoryIntro": "Use los enlaces para saltar directamente a un conjunto de datos. Cada tarjeta muestra el conteo mantenido, la fecha más defendible, la ruta de la fuente y una limitación visible.",
        "topicNavigation": "Navegación de temas de fuentes",
        "additionalInformation": "Información adicional de transparencia",
        "showEvidence": "Mostrar notas de evidencia",
        "hideEvidence": "Ocultar notas de evidencia",
        "openSource": "Abrir ruta de la fuente",
        "opensNewTab": "se abre en una pestaña nueva",
        "outOfScopeHeading": "Lo que esta página no afirma",
        "outOfScopeIntro": "El inventario no promete cobertura completa o actual en todos los lugares.",
        "outOfScope": [
          "Cada regla de un tribunal local, ordenanza municipal o práctica del condado.",
          "Elegibilidad, fondos, admisión o disponibilidad en vivo de un recurso o programa.",
          "Revisión por un abogado, exactitud legal garantizada o sustitución de asesoría legal.",
          "Jurisprudencia en tiempo real, resultados previos al juicio o análisis BJS en vivo."
        ],
        "reportHeading": "¿Encontró un problema en una fuente o dato?",
        "reportBody": "Indique la jurisdicción, el tema, el registro o enlace y la corrección propuesta. Usamos los avisos para priorizar revisiones; un aviso no cambia un registro hasta confirmarlo.",
        "nySources": {
          "eyebrow": "Fuentes de cargos de Nueva York",
          "title": "Cómo se verifican las fuentes de los cargos de Nueva York",
          "intro": "Los registros de cargos de Nueva York usan un proceso de procedencia específico para que pueda ver qué fuente oficial se comprobó, qué publicará la base de datos y por qué una entrada puede quedar retenida.",
          "authorityTitle": "Autoridad oficial",
          "authorityBody": "Para los registros del Penal Law de Nueva York, la base de datos de fuentes usa únicamente la API Open Legislation del Senado del Estado de Nueva York. Cada consulta registra los identificadores estructurados de la ley y la sección, el título oficial, el texto completo de la sección, la fecha de vigencia, el historial de publicación y un hash de contenido SHA-256. El enlace de cita oficial abre la página de la ley del Senado en formato legible.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "El importador falla de forma cerrada: si la API no devuelve un título oficial y el texto completo de la sección, o las disposiciones requeridas no corresponden exactamente al cargo, el registro queda retenido. Los registros retenidos no aparecen en la selección de cargos de Nueva York ni reciben orientación específica o exportaciones. Una actualización fallida o un cambio en la fuente no se publica como autoridad vigente; el cargo afectado se retira de la selección y su enlace de procedencia actual se desactiva hasta que se restaure la fuente exacta o el cambio sea revisado y promovido. Si no existe un manifiesto completado, se niega la disponibilidad de Nueva York.",
          "catalogTitle": "Alias y registros locales",
          "catalogBody": "Solo se permite un alias o cambio de nombre exacto cuando se confirma la sección de la API; las búsquedas actuales usan el título oficial. Las discrepancias materiales y los marcadores quedan retenidos. Los registros del código administrativo de la ciudad de Nueva York son solo de referencia porque están fuera de la API del Senado estatal y no tienen texto de fuente almacenado.",
          "reviewTitle": "La verificación de la API no es aprobación de un abogado",
          "reviewBody": "La verificación de la API confirma la identidad de la fuente, el texto devuelto, las fechas y el hash de contenido. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la interpretación de vigencia. Esos campos legales permanecen marcados como revisión por abogado pendiente hasta que los revise un profesional.",
          "linksTitle": "Consulte las divulgaciones subyacentes",
          "linksIntro": "Compare esta explicación con el inventario de fuentes mantenido, la divulgación de enlaces de estatutos, las divulgaciones de datos legales y las páginas oficiales del Senado.",
          "apiLink": "API Open Legislation del Senado de Nueva York",
          "officialLink": "Ejemplo de página oficial de una ley de Nueva York",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces de estatutos",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Nueva York, abra «Ver detalles de la fuente actual» para un cargo seleccionable y consulte su título oficial, cita, enlace de la fuente, fechas de obtención y vigencia, disponibilidad del contenido y hash del contenido. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "txSources": {
          "eyebrow": "Fuentes de cargos de Texas",
          "title": "Cómo se verifican las fuentes de los cargos de Texas",
          "intro": "Los registros de cargos de Texas usan los recursos HTML estáticos TCSS del Consejo Legislativo de Texas como vía de autoridad oficial. El manifiesto cubre las 111 filas del catálogo y publica solo las filas con sección, título y enlaces vigentes verificados.",
          "authorityTitle": "Autoridad oficial",
          "authorityBody": "El importador obtiene las leyes de Texas únicamente de tcss.legis.texas.gov/resources. Cada sección registra su código y sección TCSS, título oficial, URL de la fuente, texto obtenido, evidencia de vigencia cuando está disponible y un hash SHA-256.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "Si TCSS no está disponible, falta el ancla de sección o el título oficial, una acusación compuesta está incompleta o el título no coincide con un alias revisado explícitamente, la fila queda retenida. Las filas retenidas o pendientes de revisión no aparecen en la selección, orientación, búsqueda ni exportaciones de Texas. Una actualización fallida nunca reemplaza la autoridad vigente anterior.",
          "catalogTitle": "Alias y registros compuestos",
          "catalogBody": "Una etiqueta en lenguaje sencillo se conserva solo cuando coincide exactamente con el título TCSS o tiene una asignación de alias revisada explícitamente. Los intentos, mejoras de pena, conceptos federales, marcadores y discrepancias importantes requieren volver a seleccionar el cargo exacto, no inferir un sustituto de Texas.",
          "reviewTitle": "La verificación TCSS no es aprobación de un abogado",
          "reviewBody": "La verificación confirma el editor oficial, el texto devuelto, el título, la sección y el hash. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la interpretación de vigencia; esos campos permanecen pendientes de revisión por abogado.",
          "linksTitle": "Consulte las divulgaciones subyacentes",
          "linksIntro": "Compare esta explicación con el inventario de fuentes mantenido, la divulgación de enlaces de estatutos, las divulgaciones de datos legales y los recursos oficiales del Consejo Legislativo de Texas.",
          "officialLink": "Ejemplo de sección oficial de Texas",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces de estatutos",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Texas, abra «Ver detalles de la fuente actual» para un cargo seleccionable y consulte su título oficial, cita, enlace TCSS, fechas de obtención y vigencia, disponibilidad del contenido y hash del contenido. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "flSources": {
          "eyebrow": "Fuentes de cargos de Florida",
          "title": "Cómo se verifican las fuentes de los cargos de Florida",
          "intro": "Los registros de cargos de Florida usan las páginas oficiales de estatutos de Florida Legislature Online Sunshine. El manifiesto contiene una disposición para cada una de las 117 filas del catálogo de Florida; solo se publican los registros con respaldo completo y exacto.",
          "authorityTitle": "Autoridad oficial",
          "authorityBody": "El importador obtiene el HTML de los estatutos desde leg.state.fl.us, verifica el número de sección y el título oficial, guarda todo el texto devuelto, registra los metadatos de obtención y la evidencia de vigencia disponible, y calcula un hash SHA-256.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "El importador falla de forma cerrada si la página no está disponible, falta el ancla o el título, un cargo compuesto no tiene todas sus disposiciones o la etiqueta no tiene una correspondencia revisada explícitamente. Las filas retenidas no aparecen en selección, orientación, búsqueda ni exportaciones de Florida.",
          "catalogTitle": "Alias y cargos compuestos",
          "catalogBody": "Las etiquetas de Florida solo pueden usar un alias exacto cuando se verifican el título oficial y todas las disposiciones necesarias. Los cargos compuestos y tentativas conservan enlaces separados; el sistema no infiere una disposición cercana.",
          "reviewTitle": "La verificación de una fuente no equivale a la aprobación de un abogado",
          "reviewBody": "La verificación confirma el editor oficial, la sección, el título, el texto, los metadatos y el hash. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la vigencia; esos campos siguen pendientes de revisión legal.",
          "linksTitle": "Revise las divulgaciones subyacentes",
          "linksIntro": "Compare esta explicación con el inventario de fuentes, la divulgación de enlaces legales, las divulgaciones de datos legales y el sitio oficial de estatutos de Florida.",
          "officialLink": "Sitio oficial de estatutos de Florida",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces legales",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Florida, abra «Ver detalles de la fuente actual» para ver el título oficial, la cita, el enlace de Online Sunshine, las fechas de obtención y vigencia, la disponibilidad del contenido y el hash. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "paSources": {
          "eyebrow": "Fuentes de cargos de Pensilvania",
          "title": "Cómo se verifican las fuentes de los cargos de Pensilvania",
          "intro": "Los registros de cargos de Pensilvania usan las páginas oficiales de los Estatutos Consolidados de la Asamblea General de Pensilvania. El manifiesto conserva las 112 filas del catálogo, pero solo publica registros con respaldo legal completo y exacto.",
          "authorityTitle": "Autoridad oficial",
          "authorityBody": "El importador obtiene los Estatutos Consolidados de Pensilvania desde legis.state.pa.us, sigue el marco de estatutos del sitio cuando es necesario, verifica el título y la sección, guarda el texto completo, registra la obtención y la evidencia de vigencia y calcula un hash SHA-256.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "Si la página oficial no está disponible, falta la sección o el título, un cargo compuesto está incompleto, la cita es federal o no consolidada, o la correspondencia del catálogo es sustancialmente distinta, la fila queda retenida. Las filas retenidas de Pensilvania no aparecen en selección, orientación, búsqueda ni exportaciones.",
          "catalogTitle": "Texto legal y materiales complementarios",
          "catalogBody": "Los materiales de la Comisión de Sentencias de Pensilvania pueden complementar la clasificación o las penas, pero no pueden sustituir el texto oficial del delito. El importador nunca infiere un reemplazo de una sección cercana.",
          "reviewTitle": "La verificación de una fuente no equivale a la aprobación de un abogado",
          "reviewBody": "La verificación confirma el editor oficial, la sección, el título, el texto, los metadatos y el hash. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la vigencia; esos campos siguen pendientes de revisión legal.",
          "linksTitle": "Revise las divulgaciones subyacentes",
          "linksIntro": "Compare esta explicación con el inventario de fuentes, la divulgación de enlaces legales, las divulgaciones de datos legales y los estatutos oficiales de la Asamblea General de Pensilvania.",
          "officialLink": "Ejemplo de sección oficial de Pensilvania",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces de estatutos",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Pensilvania, abra «Ver detalles de la fuente actual» para un cargo seleccionable y consulte su título oficial, cita, enlace, fechas de obtención y vigencia, disponibilidad del contenido y hash. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "scSources": {
          "eyebrow": "Fuentes de cargos de Carolina del Sur",
          "title": "Cómo se verifican las fuentes de los cargos de Carolina del Sur",
          "intro": "Los registros de cargos de Carolina del Sur usan las páginas oficiales por capítulo del Código de Leyes de la Legislatura de Carolina del Sur. El manifiesto conserva las 128 filas del catálogo, pero solo publica registros con respaldo legal completo y exacto.",
          "authorityTitle": "Autoridad oficial",
          "authorityBody": "El importador obtiene las secciones del Código de Carolina del Sur desde scstatehouse.gov, verifica el marcador de sección, el título oficial, el texto completo, la evidencia histórica, las subdivisiones solicitadas, los metadatos de obtención y un hash SHA-256.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "Si la página oficial del capítulo no está disponible, falta la sección o el título, un cargo compuesto está incompleto, el código del catálogo no coincide exactamente con la cita o la correspondencia es sustancialmente distinta, la fila queda retenida. Las filas retenidas no aparecen en selección, orientación, búsqueda ni exportaciones.",
          "catalogTitle": "Etiquetas y alias del catálogo",
          "catalogBody": "Una etiqueta en lenguaje sencillo de Carolina del Sur se conserva solo cuando coincide exactamente con el título oficial. Un alias requiere aprobación legal documentada para ese cargo específico; hasta entonces queda retenido. Los conceptos federales, las etiquetas del Código Penal Modelo, los aumentos no respaldados, las secciones inferidas y las citas exclusivamente secundarias quedan retenidos.",
          "reviewTitle": "La verificación de una fuente no equivale a la aprobación de un abogado",
          "reviewBody": "La verificación confirma el editor oficial, la sección, el título, el texto completo, la evidencia histórica, los metadatos y el hash. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la vigencia; esos campos siguen pendientes de revisión legal.",
          "linksTitle": "Revise las divulgaciones subyacentes",
          "linksIntro": "Compare esta explicación con el inventario de fuentes, la divulgación de enlaces legales, las divulgaciones de datos legales y las páginas oficiales del Código de Leyes de Carolina del Sur.",
          "officialLink": "Código de Leyes oficial de Carolina del Sur",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces legales",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Carolina del Sur, abra «Ver detalles de la fuente actual» para ver el título oficial, la cita, el enlace al Código de Leyes, las fechas de obtención y vigencia, la disponibilidad del contenido y el hash. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "ilSources": {
          "eyebrow": "Fuentes de cargos de Illinois",
          "title": "Cómo se verifican las fuentes de cargos de Illinois",
          "intro": "Los cargos de Illinois utilizan los documentos estáticos oficiales de los Illinois Compiled Statutes de la Asamblea General de Illinois. El manifiesto conserva las 116 filas del catálogo, pero solo publica registros con respaldo legal completo y exacto.",
          "authorityTitle": "Fuente oficial",
          "authorityBody": "El importador obtiene las secciones exactas de los Illinois Compiled Statutes desde ilga.gov, verifica la identidad de la sección y el título oficial, conserva el texto completo, registra la obtención y la evidencia de vigencia cuando está disponible, y calcula un hash SHA-256.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "Si el documento oficial no está disponible, falta la sección o el título, falta una subdivisión requerida, el código del catálogo no respalda exactamente la identidad citada o la correspondencia es materialmente distinta, la fila se retiene. Las filas retenidas no aparecen en selección, orientación, búsqueda ni exportaciones.",
          "catalogTitle": "Identidades exactas y alias",
          "catalogBody": "Una etiqueta de Illinois se conserva solo cuando coincide con el título oficial. Un alias requiere una correspondencia documentada, específica del cargo y aprobada por un abogado; hasta entonces se retiene. No se sustituyen conceptos federales, etiquetas del Código Penal Modelo, tentativas, registros compuestos, secciones inferidas ni citas de fuentes secundarias.",
          "reviewTitle": "Verificar la fuente no equivale a aprobación legal",
          "reviewBody": "La verificación confirma el editor oficial, capítulo, Act, sección, título, texto completo, metadatos de obtención y hash. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la interpretación de vigencia; esos campos siguen pendientes de revisión legal.",
          "linksTitle": "Consulte las divulgaciones relacionadas",
          "linksIntro": "Compare esta explicación con el inventario de fuentes, la divulgación de enlaces legales, las divulgaciones generales de datos legales y los recursos oficiales de la Asamblea General de Illinois.",
          "officialLink": "Illinois Compiled Statutes de la Asamblea General de Illinois",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces legales",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Illinois, abra «Ver detalles de la fuente actual» para ver el título oficial, la cita exacta de ILCS, el enlace, las fechas de obtención y vigencia, la disponibilidad del contenido y el hash. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "ohSources": {
          "eyebrow": "Fuentes de cargos de Ohio",
          "title": "Cómo se verifican las fuentes de cargos de Ohio",
          "intro": "Los cargos de Ohio utilizan las páginas oficiales de secciones del Ohio Revised Code de la Comisión de Servicios Legislativos de Ohio. El manifiesto conserva las 115 filas del catálogo, pero solo publica registros con respaldo legal completo y exacto.",
          "authorityTitle": "Fuente oficial",
          "authorityBody": "El importador obtiene las secciones exactas del Ohio Revised Code desde codes.ohio.gov, verifica la identidad de la sección y el título oficial, conserva el texto completo, registra la fecha de vigencia y los metadatos de obtención, y calcula un hash SHA-256.",
          "failClosedTitle": "Por qué un cargo puede no estar disponible",
          "failClosedBody": "Si una sección oficial no está disponible, falta la sección o el título, falta una subdivisión requerida, el código del catálogo no respalda exactamente la cita o la etiqueta es materialmente distinta, la fila se retiene. Las filas retenidas de Ohio no aparecen en selección, orientación, búsqueda ni exportaciones.",
          "catalogTitle": "Identidades exactas y alias",
          "catalogBody": "Una etiqueta de Ohio se conserva solo cuando coincide con el título oficial. No se publican alias de Ohio sin una correspondencia documentada, específica del cargo y aprobada por un abogado. Los conceptos federales, las etiquetas del Código Penal Modelo, las tentativas, los registros compuestos, las secciones inferidas y las citas de fuentes secundarias permanecen retenidos.",
          "reviewTitle": "Verificar la fuente no equivale a aprobación legal",
          "reviewBody": "La verificación confirma el editor oficial, la sección, el título, el texto completo, la evidencia de vigencia, los metadatos de obtención y el hash. No significa que un abogado haya aprobado los elementos, el estado mental, la clasificación, las penas o la interpretación de vigencia; esos campos siguen pendientes de revisión legal.",
          "linksTitle": "Consulte las divulgaciones relacionadas",
          "linksIntro": "Compare esta explicación con el inventario de fuentes, la divulgación de enlaces legales, las divulgaciones generales de datos legales y los recursos oficiales del Ohio Revised Code.",
          "officialLink": "Ohio Revised Code: Ohio Laws",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces legales",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte la procedencia actual de un cargo",
          "chargeLookupBody": "En el selector de cargos de Ohio, abra «Ver detalles de la fuente actual» para ver el título oficial, la cita exacta del Ohio Revised Code, el enlace, las fechas de obtención y vigencia, la disponibilidad del contenido y el hash. Si la autoridad actual no está disponible, el cargo no se puede seleccionar y no se muestra una procedencia anterior."
        },
        "gaSources": {
          "eyebrow": "Fuentes de cargos de Georgia",
          "title": "Por qué los cargos de Georgia están retenidos actualmente",
          "intro": "El inventario de Georgia conserva las 129 filas del catálogo, pero ninguna se publica todavía como autoridad vigente. La API pública de la Asamblea General de Georgia muestra metadatos de títulos, no el texto codificado completo necesario para una correspondencia confiable.",
          "authorityTitle": "Límite de la fuente oficial",
          "authorityBody": "La revisión comprobó la API pública de la Asamblea General de Georgia y la vía oficial de acceso al código. La API pública no ofrece un documento estable de texto por sección y el servicio del Official Code of Georgia Annotated requiere acceso autenticado de Lexis. No se usa ningún sitio secundario como sustituto.",
          "failClosedTitle": "Por qué se retiene cada fila actual",
          "failClosedBody": "Hasta que se puedan verificar la identidad exacta de la sección oficial, el título coincidente, el texto completo, los metadatos de vigencia, un enlace oficial actual y la procedencia, cada fila de Georgia permanece no disponible. Las filas retenidas no aparecen en selección de cargos, orientación, búsquedas ni exportaciones.",
          "catalogTitle": "Sin sustitución por fuentes secundarias",
          "catalogBody": "Justia, OpenLaws, instrucciones modelo para jurados, descripciones del Model Penal Code, correspondencias de datos de entrenamiento, secciones inferidas, registros compuestos, conceptos federales y marcadores de posición no se tratan como autoridad estatutaria de Georgia.",
          "reviewTitle": "Una limitación de fuente no es una conclusión legal",
          "reviewBody": "Este límite solo significa que el contrato público actual de fuentes no permite verificar un registro del catálogo. No es asesoramiento legal ni determina si existe o aplica un delito de Georgia; los abogados deben consultar el código oficial vigente.",
          "linksTitle": "Consulte las divulgaciones subyacentes",
          "linksIntro": "Use el sitio oficial de la Asamblea General de Georgia para la información legislativa vigente. El catálogo publicará un cargo de Georgia solo cuando exista la evidencia oficial de sección requerida.",
          "officialLink": "Asamblea General de Georgia",
          "inventoryLink": "Inventario de fuentes de cargos",
          "statuteLink": "Divulgación de enlaces legales",
          "disclaimerLink": "Divulgaciones generales de datos legales",
          "chargeLookupTitle": "Consulte el estado de autoridad de Georgia",
          "chargeLookupBody": "El endpoint de estado de Georgia informa el límite del manifiesto comprometido. Como todas las filas actuales de Georgia están retenidas, el endpoint de procedencia no devuelve autoridad vigente en lugar de exponer enlaces antiguos o secundarios."
        },
          "labels": { "coverage": "Cobertura / conteo", "freshness": "Actualización", "sourcePath": "Ruta de la fuente", "sourceType": "Tipo de fuente", "sources": "Fuentes nombradas", "citations": "Formato de cita / referencia", "providerDisclosure": "Divulgación del proveedor", "limitation": "Limitación" },
        "sourceTypes": {
          "primaryLegalText": "Texto legal primario",
          "secondaryResearch": "Investigación secundaria",
          "synthesizedResearch": "Contenido educativo sintetizado",
          "publicDirectory": "Directorio o recurso público",
          "externalProvider": "Proveedor externo",
          "mixedResearch": "Investigación legal mixta"
        },
        "confidence": {
          "primary": "Revisada en fuente primaria",
          "secondary": "Revisada en fuente secundaria",
          "synthesized": "Sintetizada / general",
          "availability": "Comprobación de enlace / disponibilidad",
          "conditional": "Comprobación condicional del proveedor",
          "mixed": "Evidencia mixta"
        },
        "confidenceDescription": {
          "primary": "Se revisó el texto legal o gubernamental primario específico de los registros indicados.",
          "secondary": "Investigaciones públicas o directorios especializados respaldan los registros; no es una opinión legal.",
          "synthesized": "Contenido educativo o editorial reunido de fuentes generales; no lo cite como estatuto.",
          "availability": "Se revisó un enlace, contacto o registro. Esto no prueba elegibilidad ni operación actual.",
          "conditional": "Un proveedor puede validar una consulta si está disponible; el resultado depende del proveedor, los datos y el servicio.",
          "mixed": "Distintas partes usan distintos niveles de evidencia; lea la limitación y la nota de evidencia."
        },
        "coverage": {
          "federalStatutes": "{{count}} entradas federales en el conjunto mantenido.",
          "charges": "{{count}} registros de cargos; el orden es delito grave / delito menor / infracción. Los registros de California con alternativas se cuentan en el nivel más grave indicado, incluidas las variantes condicionales; esto no predice el cargo ni la sentencia de un caso individual.",
          "explanations": "{{count}} explicaciones tienen una fuente registrada; las capas jurisdiccionales adicionales no son uniformes.",
          "procedure": "{{count}} jurisdicciones (total / registros de confianza media).",
          "collateral": "{{count}} registros de jurisdicciones almacenados (consecuencias / licencia / inmigración / registro). La cifra de registro cuenta datos de investigación, no cobertura de orientación verificada.",
          "rights": "Resúmenes generales de derechos constitucionales; no se afirma cobertura uniforme por estado.",
          "expungement": "{{count}} registros jurisdiccionales, incluido el federal.",
          "diversion": "{{count}} programas (total / actualmente activos).",
          "legalAid": "{{count}} registros (organizaciones / etiquetas jurisdiccionales).",
          "glossary": "{{count}} términos del glosario.",
          "courtServices": "{{count}} entradas de sistemas judiciales.",
          "statuteLinks": "{{count}} configuraciones de URL jurisdiccionales.",
          "detention": "{{count}} registros (instalaciones / estados).",
          "consulates": "{{count}} registros de contacto por país.",
          "publicResources": "Enlaces de recursos públicos usados por páginas de apoyo; no se afirma que sean completos.",
          "juryInstructions": "Series y referencias seleccionadas; no todos los cargos o jurisdicciones.",
          "validation": "Se documentan tres servicios externos de validación o consulta.",
          "statistics": "Publicaciones estadísticas nombradas; no hay un canal BJS en vivo activo.",
          "ai": "Se documenta un proveedor externo de IA."
        },
        "items": {
          "federalStatutes": { "title": "Estatutos federales", "summary": "Un conjunto inicial pequeño de entradas federales para referencias de derecho federal.", "freshness": "Índice revisado en julio de 2026; compruebe el código actual.", "limitation": "No es todo el Código de EE.UU.; un enlace activo no demuestra que una disposición aplique.", "evidence": "Las entradas citan texto del Cornell Legal Information Institute. Es una ruta a texto primario, no aprobación de un abogado." },
          "charges": { "title": "Cargos penales", "summary": "El catálogo organiza nombres de delitos, clasificaciones y citas en estados, territorios, D.C. y jurisdicción federal.", "freshness": "El conteo se lee del registro de cargos mantenido.", "limitation": "El catálogo es seleccionado y parcialmente sintetizado. Algunos códigos son marcadores internos; verifique cada cita en el código oficial actual.", "evidence": "El registro contiene 7.155 entradas: 3.772 delitos graves, 3.322 delitos menores y 61 infracciones en 57 códigos jurisdiccionales." },
          "explanations": { "title": "Explicaciones de cargos", "summary": "Explicaciones sencillas relacionan patrones de cargos con términos, grados y detalles jurisdiccionales.", "freshness": "Los campos de fuentes y capas se leen de los registros mantenidos.", "limitation": "Solo 49 de 60 explicaciones base tienen una fuente registrada. La cobertura de capas varía; las demás son generales.", "evidence": "Hay 60 explicaciones base y 2.818 registros de capas jurisdiccionales. Una fuente registrada aún requiere revisar la ley actual." },
          "procedure": { "title": "Reglas de procedimiento y plazos", "summary": "Reglas de lectura de cargos, fianza, juicio rápido, llamadas y ciertos plazos previos al juicio alimentan la cronología.", "freshness": "El índice indica que la revisión jurisdiccional fue revalidada en julio de 2026.", "limitation": "Hay 57 entradas: 52 de alta confianza y cinco territoriales de confianza media. Algunos campos de audiencia preliminar y descubrimiento son estimaciones.", "evidence": "Las reglas separan la confianza del registro de los campos estimados. Las estimaciones no son garantías y pueden regir órdenes locales." },
          "collateral": { "title": "Consecuencias colaterales", "summary": "Información estatal sobre voto, empleo, beneficios, vivienda, licencias, inmigración, registros y plazos.", "freshness": "La mayoría de los registros están fechados en marzo de 2026; revise la ley actual.", "limitation": "Las consecuencias dependen del delito, la sentencia, supervisión, agencias y hechos no representados aquí.", "evidence": "Los registros mantenidos cubren 51 claves jurisdiccionales en varias familias, con confianza mixta." },
          "rights": { "title": "Derechos constitucionales", "summary": "Resúmenes educativos generales sobre silencio, abogado, registros y juicio rápido.", "freshness": "Contenido editorial estático; no se afirma vigencia universal.", "limitation": "Los resúmenes amplios tienen excepciones y procedimientos estatales. No son una base completa de derecho constitucional.", "evidence": "Se enlazan materiales constitucionales públicos; confirme la regla en la jurisdicción aplicable." },
          "expungement": { "title": "Eliminación y alivio de antecedentes", "summary": "Resúmenes jurisdiccionales distinguen eliminación, sellado, anulación y otras formas de alivio.", "freshness": "Cada entrada tiene su fecha; los registros antiguos necesitan revisión.", "limitation": "Cambian elegibilidad, tarifas, plazos y formularios. Una regla listada no determina elegibilidad.", "evidence": "El registro mantenido tiene 52 jurisdicciones y conserva citas y fechas cuando están disponibles." },
          "diversion": { "title": "Programas de desvío", "summary": "Directorio de programas estatales y locales de desvío o tribunales especializados.", "freshness": "Algunas fichas se revisaron en noviembre de 2026. Otros registros pueden ser anteriores.", "limitation": "Los 110 registros no son un directorio completo. Revisar URL no confirma elegibilidad, fondos, admisión, horarios ni operación.", "evidence": "108 registros están marcados como activos. Las fuentes incluyen NADCP, NDAA, tribunales, fiscales y agencias públicas." },
          "legalAid": { "title": "Organizaciones de ayuda legal", "summary": "Registros iniciales de defensores públicos, inmigración, ayuda civil y defensores federales.", "freshness": "El encabezado indica última actualización en marzo de 2026; contacte a la organización.", "limitation": "Un registro o enlace activo no significa que acepte el caso, atienda a la persona o tenga capacidad.", "evidence": "El registro tiene 198 organizaciones en 55 etiquetas jurisdiccionales y usa fuentes EOIR, LSC y defensorías." },
          "glossary": { "title": "Glosario legal", "summary": "Definiciones en lenguaje sencillo de términos usados en el producto.", "freshness": "El conteo y los términos se leen del glosario mantenido.", "limitation": "Son resúmenes educativos y pueden omitir significados o excepciones jurisdiccionales.", "evidence": "El glosario contiene 50 términos con enlaces opcionales y fechas por término." },
          "courtServices": { "title": "Servicios judiciales y enlaces", "summary": "Sitios y localizadores oficiales ayudan a encontrar información judicial local.", "freshness": "El mapa judicial figura verificado en enero de 2025; los enlaces pueden cambiar.", "limitation": "Una página o localizador no es una base de reglas locales ni confirma un plazo o servicio.", "evidence": "El registro tiene 52 sistemas judiciales. Confirme reglas y trámites con el tribunal." },
          "statuteLinks": { "title": "Configuraciones de enlaces de estatutos", "summary": "Rutas y generación de URL por jurisdicción para encontrar texto legal público.", "freshness": "Los enlaces se revisan con scripts; compruebe la página actual.", "limitation": "Una URL que responde solo indica disponibilidad. Redirecciones o espejos pueden no ser oficiales o actuales.", "evidence": "La configuración cubre 52 claves jurisdiccionales y registra rutas oficiales o secundarias según el lugar." },
          "detention": { "title": "Instalaciones de detención", "summary": "Información pública de contacto e instalaciones para búsquedas de recursos de detención.", "freshness": "Los directorios cambian sin aviso; llame a la instalación o agencia.", "limitation": "Una instalación listada no prueba dónde está detenida una persona ni que visitas o teléfonos funcionen.", "evidence": "El registro lista 29 instalaciones en 13 estados y usa investigación pública relacionada con ICE." },
          "consulates": { "title": "Contactos consulares", "summary": "Contactos consulares por país para preparación familiar y recursos de emergencia.", "freshness": "Los datos cambian; use la fuente oficial del país antes de llamar.", "limitation": "Un contacto no promete respuesta, representación legal o asistencia en un caso concreto.", "evidence": "El registro tiene 20 países con sitio web y contacto consular principal." },
          "publicResources": { "title": "Otros recursos públicos", "summary": "Enlaces nacionales como 211, HUD, EEOC, reinserción y apoyo comunitario.", "freshness": "Los enlaces se revisan periódicamente, no continuamente.", "limitation": "Es una selección, no un directorio completo; geografía, elegibilidad y disponibilidad varían.", "evidence": "El índice interno identifica organizaciones y usos. Revisar enlaces no verifica calidad o elegibilidad." },
          "juryInstructions": { "title": "Referencias de instrucciones al jurado", "summary": "Series, números y rutas públicas seleccionadas asociadas con registros de cargos.", "freshness": "La cobertura es selectiva; confirme con el tribunal emisor.", "limitation": "Algunas series son de pago y no todos los cargos o jurisdicciones tienen referencia.", "evidence": "La capa contiene referencias seleccionadas; un número no prueba que el texto actual sea igual." },
          "validation": { "title": "Servicios externos de validación", "summary": "Consultas opcionales apoyan verificaciones de citas, casos, estatutos y ordenanzas municipales.", "freshness": "La disponibilidad y respuesta del proveedor cambia al consultar.", "limitation": "La validación condicional no garantiza exactitud legal. Cobertura, autenticación, límites y consulta afectan el resultado.", "evidence": "Se documentan CourtListener, OpenLaws y LOCUS-v1. LOCUS solo complementa cargos de ordenanzas locales." },
          "statistics": { "title": "Estadísticas citadas en el contenido", "summary": "Referencias estadísticas públicas usadas en contenido educativo y de apoyo, separadas de las bases de reglas legales.", "freshness": "Las estadísticas pueden envejecer aunque la publicación siga disponible; importa la edición citada.", "limitation": "Los análisis BJS y las API de estadísticas delictivas en vivo no son fuentes activas del producto. Las cifras históricas no predicen un caso individual.", "evidence": "Las referencias incluyen el Sourcebook FY 2024 de la U.S. Sentencing Commission y estudios BJS sobre acusados de delitos graves y detención previa al juicio; revise el alcance y fecha de cada publicación." },
          "ai": { "title": "Proveedor de orientación de IA", "summary": "Divulgación del proveedor externo usado para orientación, resúmenes y documentos.", "freshness": "Los detalles del proveedor pueden cambiar; revise la divulgación actual.", "limitation": "La IA puede estar incompleta, estimada, mal traducida o equivocada. No es abogado ni asesoría legal.", "evidence": "Proveedor: Anthropic Claude Sonnet 4 (claude-sonnet-4-6) por API. Antes del procesamiento con IA, OpenDefender intenta eliminar identificadores comunes como números de teléfono, direcciones de correo electrónico y números de Seguro Social. Pueden quedar nombres, números de caso y otros datos identificativos. Los prompts de la API no se usan para entrenar modelos; Anthropic generalmente elimina los datos de la API en un plazo de 30 días, con excepciones por seguridad o requisitos legales. OpenDefender conserva temporalmente casos y comentarios en la memoria del servidor, normalmente hasta 6 horas o un reinicio. No existe privilegio abogado-cliente." }
        }
      }
    },
    "publicDefenderSearch": {
      "title": "Encontrar Oficinas de Defensor Público",
      "inputLabel": "Ingrese Código Postal",
      "inputPlaceholder": "Ingrese código postal de 5 dígitos",
      "searchButton": "Buscar",
      "searching": "Buscando...",
      "noResults": "No se encontraron oficinas de defensor público dentro de 50 millas. Intente con un código postal diferente o contacte a su tribunal local para información.",
      "error": "Por favor ingrese un código postal válido de 5 dígitos",
      "errorGeneral": "No se puede buscar oficinas. Por favor intente nuevamente o contacte a su tribunal local para información.",
      "county": "Condado",
      "milesAway": "mi de distancia",
      "address": "Dirección",
      "phone": "Teléfono",
      "email": "Correo Electrónico",
      "hours": "Horario",
      "services": "Servicios",
      "directions": "Direcciones"
    },
    "legalAidSearch": {
      "title": "Encontrar Organizaciones de Asistencia Legal",
      "inputLabel": "Ingrese Código Postal",
      "inputPlaceholder": "Ingrese código postal de 5 dígitos",
      "searchButton": "Buscar",
      "searching": "Buscando...",
      "noResults": "No se encontraron organizaciones de asistencia legal dentro de 100 millas. Intente con un código postal diferente o contacte a la asociación de abogados de su estado.",
      "error": "Por favor ingrese un código postal válido de 5 dígitos",
      "errorGeneral": "No se puede buscar organizaciones. Por favor intente nuevamente o contacte a la asociación de abogados local.",
      "servicesOffered": "Servicios Ofrecidos",
      "alertMessage": "Estas organizaciones se enfocan en asistencia legal de justicia penal e inmigración. Los servicios a menudo son gratuitos o de bajo costo para quienes califican.",
      "resultsFound": "Se encontró {{count}} organización{{plural}} cerca de usted"
    },
    "searchResults": {
      "foundOffices": "Se encontró {{count}} oficina{{plural}} cerca de usted"
    }
  },
  "disclosure": {
    "label": "Información legal importante",
    "summary": "OpenDefender ofrece información educativa general basada en fuentes legales públicas, datos seleccionados y, a veces, texto generado por IA; no es asesoramiento legal. La información puede estar incompleta, estimada o desactualizada. Verifique detalles, plazos y citas importantes con un abogado o una fuente oficial."
  },
  "footer": {
    "tagline": "Expandiendo el acceso a la justicia a través de orientación legal y recursos impulsados por IA.",
    "legalResources": "Recursos Legales",
    "knowYourRights": "Conozca sus Derechos",
    "courtProcedures": "Procedimientos Judiciales",
    "legalGlossary": "Glosario Legal",
    "recordExpungement": "Eliminación de Antecedentes",
    "friendsFamily": "Para Amigos y Familia",
    "courtRecords": "Buscar Registros Judiciales",
    "getHelp": "Obtener Ayuda",
    "getCaseGuidance": "Obtener Orientación de Caso",
    "immigrationEnforcement": "Aplicación de Inmigración",
    "diversionPrograms": "Programas de Desviación",
    "findLocalCourts": "Encontrar Tribunales Locales",
    "findPublicDefender": "Encontrar Defensor Público",
    "legalAidOrgs": "Organizaciones de Asistencia Legal",
    "about": "Acerca de",
    "ourMission": "Nuestra Misión",
    "developmentRoadmap": "Hoja de Ruta de Desarrollo",
    "privacyPolicy": "Política de Privacidad",
    "noticeDisclaimers": "Avisos y Exenciones",
    "rightToCounsel": "Derecho a un Abogado",
    "forDevelopers": "Para Desarrolladores",
    "viewOnGithub": "Ver en GitHub",
    "viewOnX": "Seguir en X",
    "privacyFirst": "Privacidad primero",
    "copyright": "© 2026 Defensor Público IA. No sustituye el asesoramiento legal profesional.",
    "legalDisclaimer": "Solo información legal general — no sustituye el asesoramiento legal profesional. Consulte siempre a un abogado calificado para su situación específica."
  },
  "directory": {
    "hero": {
      "title": "Directorio del Sitio",
      "subtitle": "Cada página de OpenDefender, organizada según lo que necesita."
    }
  },
  "beta": {
    "label": "Beta",
    "messageFull": "Nuestra orientación está cuidadosamente investigada, pero seguimos mejorando las funciones según los comentarios de los usuarios.",
    "messageShort": "Seguimos mejorando las funciones según los comentarios."
  },
  "common": {
    "close": "Cerrar",
    "cancel": "Cancelar",
    "submit": "Enviar",
    "search": "Buscar",
    "loading": "Cargando...",
    "error": "Error",
    "success": "Éxito",
    "email": "Correo Electrónico",
    "phone": "Teléfono",
    "address": "Dirección",
    "name": "Nombre",
    "description": "Descripción",
    "learnMore": "Aprenda Más",
    "getStarted": "Comenzar",
    "back": "Volver",
    "next": "Siguiente",
    "save": "Guardar",
    "important": "Importante",
    "privacyFirst": "Privacidad Primero",
    "backToHome": "Volver al Inicio",
    "skipToContent": "Saltar al contenido principal"
  },
  "support": {
    "title": "Recursos de Apoyo",
    "subtitle": "Ayuda práctica para los desafíos de la vida durante su caso",
    "description": "Enfrentar desafíos legales afecta cada parte de su vida. Estos recursos pueden ayudarle a manejar las preocupaciones del día a día para que pueda concentrarse en su caso.",
    "viewResources": "Ver recursos",
    "availableNow": "Disponible Ahora",
    "comingSoon": "Próximamente",
    "groups": {
      "dailyLife": "Vida Diaria",
      "legalCourt": "Legal y Tribunal",
      "health": "Salud y Bienestar"
    },
    "backToSupport": "Volver a Apoyo",
    "startHere": "Comience Aquí",
    "nextStep": "Comience con el primer paso",
    "practicalSteps": "Pasos prácticos",
    "helpfulResources": "Recursos Útiles",
    "pageSections": "En esta página",
    "topicDirectory": "Explorar temas de apoyo",
    "partners": "Socios comunitarios",
    "faqs": "Preguntas frecuentes",
    "startHereCard": {
      "heading": "¿No sabe por dónde empezar?",
      "callout": "Llame o envíe un mensaje al 211",
      "calloutDesc": "El 211 le conecta con servicios locales de vivienda, alimentos, atención médica y beneficios — gratuito, disponible 24/7, en todo el país. Es la forma más rápida de encontrar lo que hay disponible cerca de usted.",
      "eligibilityNote": "Algunos programas preguntan sobre casos abiertos o condenas previas. Vale la pena llamar para preguntar — muchos son más flexibles de lo que el personal de admisión sugiere inicialmente."
    },
    "screenerCallout": {
      "heading": "¿Fue arrestado recientemente o le acaban de presentar cargos?",
      "body": "Verifique qué está en riesgo ahora mismo — vivienda, empleo, beneficios, familia — y obtenga una lista personalizada de próximos pasos antes de su primera fecha en el tribunal."
    },
    "relatedResources": "Recursos Relacionados",
    "visitWebsite": "Visitar sitio web",
    "free": "Gratis",
    "resourceType": {
      "national": "Nacional",
      "state": "Estatal",
      "local": "Local",
      "online": "En Línea"
    },
    "priority": {
      "high": "Prioridad",
      "medium": "Útil",
      "low": "Opcional"
    },
    "faq": {
      "title": "Preguntas Frecuentes"
    },
    "tips": {
      "title": "Consejos Útiles"
    },
    "note": {
      "title": "Nota:",
      "content": "Estos recursos son solo para información general y no constituyen asesoramiento legal. Cada situación es diferente. Si tiene preguntas específicas, consulte con un abogado licenciado."
    },
    "disclaimer": "Esta información es solo para propósitos educativos generales y no constituye asesoramiento legal, financiero, médico o profesional. Los recursos listados son organizaciones de terceros no afiliadas con OpenDefender. No garantizamos la exactitud o disponibilidad de recursos externos. Siempre verifique la información y consulte con los profesionales apropiados para su situación específica.",
    "relatedLinks": {
      "employment": "Apoyo Laboral",
      "finances": "Ayuda Financiera",
      "courtLogistics": "Logística de la Corte",
      "mentalHealth": "Salud Mental y Tratamiento",
      "process": "Proceso Penal",
      "rights": "Sus Derechos",
      "courtLocator": "Encontrar Su Corte",
      "publicDefender": "Encontrar Ayuda Legal",
      "familyFriends": "Para Familia y Amigos",
      "transportation": "Ayuda con Transporte",
      "childcare": "Apoyo para el Cuidado Infantil",
      "housing": "Ayuda con Vivienda",
      "familyCare": "Apoyo para el Cuidado Familiar",
      "reputation": "Reputación y Registros",
      "recordClearing": "Evaluador de Eliminación de Antecedentes"
    },
    "employment": {
      "overview": "Enfrentar cargos penales puede crear incertidumbre sobre su trabajo. Entender sus derechos y planificar con anticipación puede ayudar a proteger su empleo mientras se concentra en su caso.",
      "actions": {
        "knowRights": {
          "title": "Conozca sus derechos laborales",
          "description": "En la mayoría de los estados, los empleadores no pueden despedirlo automáticamente por ser arrestado (un arresto no es una condena). Sin embargo, las políticas varían. Revise su contrato de empleo y el manual de la empresa.",
          "timeframe": "Esta semana"
        },
        "reviewPolicy": {
          "title": "Revise la política de su empresa",
          "description": "Busque políticas sobre verificaciones de antecedentes, ausencias y cómo su empleador maneja cargos pendientes. Recursos Humanos puede proporcionar esta información sin que usted revele detalles.",
          "timeframe": "Esta semana"
        },
        "document": {
          "title": "Documente todo",
          "description": "Mantenga registros de cualquier comunicación relacionada con el trabajo, evaluaciones de desempeño y asistencia. Esto le protege si surgen problemas más adelante."
        },
        "planAbsence": {
          "title": "Planifique para ausencias por corte",
          "description": "Puede necesitar tiempo libre para fechas de corte. Considere usar PTO, solicitar licencia sin pago, o trabajar con su abogado para programar audiencias cuando sea posible."
        }
      },
      "resources": {
        "eeoc": {
          "description": "Agencia federal que hace cumplir las leyes de discriminación laboral. Proporciona orientación sobre sus derechos si enfrenta discriminación laboral."
        },
        "nelp": {
          "description": "Aboga por políticas que crean buenos empleos y mejoran los estándares laborales, especialmente para trabajadores de bajos salarios."
        },
        "workplaceFairness": {
          "description": "Información gratuita sobre derechos laborales, incluyendo despido injustificado, discriminación y políticas de licencia."
        },
        "legalAidWork": {
          "description": "Proporciona asistencia legal gratuita en asuntos laborales incluyendo despido injustificado y discriminación laboral."
        },
        "careerOneStop": {
          "description": "Recurso del Departamento de Trabajo de EE.UU. para búsqueda de empleo, capacitación y desarrollo profesional si necesita encontrar nuevo empleo."
        },
        "jobCenters": {
          "description": "Servicios locales gratuitos incluyendo asistencia en búsqueda de empleo, ayuda con currículum y conexiones con programas de capacitación."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Me pueden despedir por ser arrestado?",
          "answer": "Depende de su estado y empleador. La mayoría de los estados tienen empleo 'a voluntad', lo que significa que los empleadores pueden despedir por muchas razones. Sin embargo, algunos estados tienen leyes que protegen a los empleados de discriminación basada en registros de arresto (no condenas). Los trabajos del sector público a menudo tienen más protecciones. Verifique las leyes de su estado y su contrato de empleo."
        },
        "q2": {
          "question": "¿Tengo que decirle a mi empleador sobre mi caso?",
          "answer": "Generalmente, no está obligado a ofrecer información voluntariamente sobre cargos pendientes a menos que su contrato de empleo o política de la empresa lo requiera específicamente. Sin embargo, si le preguntan directamente en una solicitud de empleo o por Recursos Humanos, mentir podría ser motivo de despido. Consulte a un abogado si no está seguro."
        },
        "q3": {
          "question": "¿Qué pasa si mi trabajo requiere verificación de antecedentes?",
          "answer": "Muchos empleadores realizan verificaciones de antecedentes. Los arrestos (no condenas) pueden no aparecer en todas las verificaciones, y algunos estados limitan lo que los empleadores pueden considerar. Si su caso es desestimado o es absuelto, puede ser posible sellar los registros. Un abogado puede asesorarle sobre su situación específica."
        },
        "q4": {
          "question": "¿Puedo obtener tiempo libre para citas en la corte?",
          "answer": "Muchos estados tienen leyes que protegen a los empleados citados a la corte como jurados o testigos. Algunos también protegen a los acusados. Verifique las leyes de su estado y considere usar PTO, FMLA (si aplica), o negociar con su empleador."
        }
      },
      "tips": {
        "tip1": "No discuta los detalles de su caso con compañeros de trabajo — mantenga las conversaciones profesionales",
        "tip2": "Guarde copias de evaluaciones de desempeño y comentarios positivos de antes de su caso",
        "tip3": "Si está buscando trabajo, investigue las leyes 'ban the box' en su estado que limitan cuándo los empleadores pueden preguntar sobre historial criminal",
        "tip4": "Considere consultar a un abogado laboral si cree que está siendo tratado injustamente en el trabajo"
      },
      "courtTimeOff": {
        "sectionTitle": "Plantillas para Tiempo Libre por Corte",
        "sectionDescription": "Use estas plantillas listas para solicitar tiempo libre del trabajo para comparecencias en la corte. Cópielas y personalícelas con sus datos.",
        "tipLabel": "Consejo",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir",
        "personalizeNote": "Reemplace el texto [entre corchetes] con su propia información antes de enviar.",
        "emailTemplates": {
          "title": "Plantillas de Correo Electrónico",
          "formal": {
            "label": "Correo Formal al Gerente/Recursos Humanos",
            "subject": "Asunto: Solicitud de Tiempo Libre — Comparecencia en Corte el [Fecha]",
            "body": "Estimado/a [Nombre del Gerente / Departamento de Recursos Humanos],\n\nLe escribo para solicitar tiempo libre el [fecha(s)] debido a una comparecencia obligatoria en la corte. Anticipo estar no disponible desde [hora de inicio] hasta [hora de fin].\n\nEntiendo que esto puede afectar mis deberes regulares y estoy dispuesto/a a:\n• Completar cualquier tarea urgente antes de mi ausencia\n• Coordinar cobertura con un colega\n• Recuperar el tiempo el [fecha/hora alternativa]\n\nPor favor déjeme saber qué documentación pueda necesitar. Puedo proporcionar un aviso de la corte o citación si es necesario.\n\nGracias por su comprensión. Estoy comprometido/a a minimizar cualquier interrupción al equipo.\n\nAtentamente,\n[Su Nombre]\n[Su Puesto]\n[Fecha]"
          },
          "brief": {
            "label": "Correo Breve al Supervisor Directo",
            "subject": "Asunto: Tiempo Libre Necesario — [Fecha]",
            "body": "Hola [Nombre del Supervisor],\n\nNecesito solicitar [el día libre / unas horas libres] el [fecha] por un asunto legal personal que requiere mi presencia en el juzgado.\n\nPlaneo [llegar tarde / salir temprano / estar fuera todo el día] y me aseguraré de que mi trabajo esté cubierto. Puedo [llegar temprano al día siguiente / quedarme tarde / trabajar remotamente] para recuperar el tiempo.\n\nPor favor déjeme saber si necesita algo de mi parte con anticipación.\n\nGracias,\n[Su Nombre]"
          },
          "multipleDate": {
            "label": "Solicitud de Múltiples Fechas de Corte",
            "subject": "Asunto: Próximas Ausencias Programadas — Obligaciones de Corte",
            "body": "Estimado/a [Nombre del Gerente / Departamento de Recursos Humanos],\n\nLe escribo para informarle sobre varias fechas próximas en las que necesitaré tiempo libre para comparecencias obligatorias en la corte:\n\n• [Fecha 1] — [tiempo estimado de ausencia, ej., día completo o solo la mañana]\n• [Fecha 2] — [tiempo estimado de ausencia]\n• [Fecha 3] — [tiempo estimado de ausencia]\n\nEstas fechas están establecidas por la corte y no puedo reprogramarlas. Quiero planificar con anticipación para que mis responsabilidades estén cubiertas:\n\n• Completaré cualquier asignación urgente antes de cada ausencia\n• Puedo coordinar con [nombre del colega] para cobertura\n• Estoy disponible para recuperar el tiempo según sea necesario\n\nPor favor déjeme saber qué documentación o aviso previo requiere. Agradezco su flexibilidad y le mantendré informado/a si alguna fecha cambia.\n\nAtentamente,\n[Su Nombre]\n[Su Puesto]"
          }
        },
        "callScripts": {
          "title": "Guiones para Llamadas Telefónicas",
          "description": "Si prefiere llamar en vez de enviar correo electrónico, aquí hay guiones para guiar su conversación.",
          "manager": {
            "label": "Llamando a Su Gerente",
            "script": "Hola [Nombre del Gerente], soy [Su Nombre]. ¿Tiene un minuto para hablar?\n\nNecesito informarle que tengo una comparecencia obligatoria en la corte el [fecha] y necesitaré [el día libre / tiempo libre de ___ a ___].\n\nQuería darle el mayor aviso posible para que podamos planificar la cobertura. Puedo [terminar mis tareas actuales antes / pedir a un compañero que me cubra / recuperar las horas].\n\n¿Hay algún formulario que necesite llenar o algo que necesite de mi parte?\n\nGracias por su comprensión. Le mantendré informado/a si algo cambia."
          },
          "hr": {
            "label": "Llamando a Recursos Humanos",
            "script": "Hola, mi nombre es [Su Nombre] del departamento de [departamento]. Llamo porque necesito solicitar tiempo libre para una comparecencia en la corte el [fecha].\n\n¿Podría informarme:\n• ¿Cuál es el proceso para solicitar este tipo de licencia?\n• ¿Necesito presentar alguna documentación, como un aviso de la corte?\n• ¿Se descontará de mi PTO, o hay una política separada para comparecencias en corte?\n\nAgradezco su ayuda. ¿Podría también enviarme por correo electrónico los formularios que necesite llenar? Mi correo es [su correo electrónico]."
          },
          "tips": {
            "label": "Consejos para la Llamada",
            "items": {
              "tip1": "Sea breve — no necesita compartir detalles sobre su caso",
              "tip2": "Enfóquese en la logística: cuándo estará fuera y cómo manejará su trabajo",
              "tip3": "Pregunte sobre la política de licencias — puede estar cubierto por la ley estatal",
              "tip4": "Tome notas de lo que le digan y haga seguimiento por escrito",
              "tip5": "Mantenga la calma y sea profesional — esta es una solicitud laboral normal"
            }
          }
        },
        "legalRights": {
          "title": "Conozca Sus Derechos",
          "description": "Muchos estados tienen leyes que protegen a los empleados que necesitan tiempo libre para la corte. Aquí hay puntos clave:",
          "rights": {
            "r1": "La mayoría de los estados requieren que los empleadores den tiempo libre para el servicio de jurado y citaciones de testigos — verifique si su estado también cubre a los acusados",
            "r2": "Su empleador generalmente no puede despedirlo por responder a una orden judicial o citación",
            "r3": "Algunos estados requieren que los empleadores proporcionen licencia pagada para comparecencias en corte",
            "r4": "Si su empleador toma represalias contra usted por asistir a la corte, documente todo y contacte a un abogado laboral",
            "r5": "Puede pedirle a su abogado que ayude a programar audiencias alrededor de su horario de trabajo cuando sea posible"
          }
        }
      }
    },
    "finances": {
      "navigation": {
        "quick-actions": "Acciones rápidas",
        "benefits": "Beneficios",
        "court-fees": "Tarifas judiciales",
        "resources": "Recursos",
        "faqs": "Preguntas frecuentes y consejos"
      },
      "overview": "Los casos legales pueden afectar sus finanzas a través de honorarios de abogados, multas, tiempo de trabajo perdido y más. Entender sus opciones para manejar estos costos puede reducir el estrés y ayudarle a concentrarse en su caso.",
      "nextStep": "Comience con las acciones rápidas",
      "actions": {
        "assessCosts": {
          "title": "Evalúe los costos potenciales",
          "description": "Los gastos comunes incluyen fianza, honorarios de abogado, tarifas judiciales, multas, costos de libertad condicional e ingresos perdidos. Hacer una lista le ayuda a planificar y priorizar.",
          "timeframe": "Esta semana"
        },
        "explorePD": {
          "title": "Explore defensor público o ayuda legal",
          "description": "Si no puede pagar un abogado, el tribunal puede asignarle un defensor público sin costo. Esta solicitud se hace al juez en su primera comparecencia — no se tramita directamente con la oficina del defensor público. Los límites de ingresos varían según la jurisdicción.",
          "timeframe": "Inmediatamente"
        },
        "feeWaiver": {
          "title": "Pregunte sobre exenciones de tarifas",
          "description": "Muchas cortes ofrecen exenciones de tarifas para costos de presentación, multas y otros cargos si demuestra dificultades financieras. Pida los formularios de exención al secretario de la corte."
        },
        "paymentPlan": {
          "title": "Solicite un plan de pago",
          "description": "Las cortes a menudo permiten planes de pago para multas y tarifas. Esto puede hacer los costos más manejables y ayudarle a evitar penalidades adicionales por falta de pago."
        },
        "emergencyAid": {
          "title": "Busque asistencia de emergencia",
          "description": "Organizaciones sin fines de lucro locales, iglesias y organizaciones comunitarias pueden ofrecer asistencia de emergencia para alquiler, servicios públicos o comida mientras enfrenta problemas legales."
        },
        "incomeLoss": {
          "title": "Planifique para posible pérdida de ingresos",
          "description": "Si puede perder tiempo de trabajo, investigue beneficios de desempleo, beneficios por discapacidad (si aplica), o programas de asistencia para ayudar a cubrir brechas."
        }
      },
      "resources": {
        "findLaw": {
          "description": "Directorio de proveedores de ayuda legal gratuita y de bajo costo en su área, organizado por estado y área de práctica."
        },
        "lawHelp": {
          "description": "Directorio estado por estado de organizaciones de ayuda legal que brindan asistencia legal gratuita a personas de bajos ingresos."
        },
        "benefits": {
          "description": "Herramienta oficial del gobierno de EE.UU. para verificar elegibilidad para programas de beneficios federales, estatales y locales incluyendo asistencia alimentaria, atención médica y vivienda."
        },
        "unitedWay": {
          "description": "Llame o envíe un mensaje de texto al 211 para conectarse con recursos locales para comida, servicios públicos, asistencia de alquiler y otras necesidades básicas en su comunidad."
        },
        "modestMeans": {
          "description": "Programas del colegio de abogados estatal que conectan clientes de ingresos moderados con abogados que ofrecen servicios a tarifas reducidas."
        },
        "cfpb": {
          "description": "Agencia federal que ofrece herramientas y guías para manejar deudas, entender el crédito y tratar con cobradores de deudas."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Cómo sé si califico para un defensor público?",
          "answer": "La elegibilidad se basa en ingresos y activos. No existe un estándar nacional único — los umbrales varían por estado y tribunal, generalmente entre el 125% y el 250% del nivel federal de pobreza. La corte le preguntará sobre sus finanzas en su primera comparecencia. Esté preparado con recibos de pago, declaraciones de impuestos o prueba de beneficios. En caso de duda, solicite — los tribunales determinan la elegibilidad de forma individual."
        },
        "q2": {
          "question": "¿Qué pasa si no puedo pagar multas o tarifas?",
          "answer": "Las cortes no pueden encarcelarle simplemente por no poder pagar. Si genuinamente no puede pagar, pida una exención de tarifas, plan de pago, o alternativa de servicio comunitario. Documente sus dificultades financieras y traiga pruebas a la corte."
        },
        "q3": {
          "question": "¿Los costos legales pueden afectar mi crédito?",
          "answer": "Las multas y tarifas judiciales enviadas a cobranzas pueden afectar su crédito. Algunas jurisdicciones están alejándose de esta práctica. Si tiene dificultades, pregunte sobre planes de pago antes de que las cuentas vayan a cobranzas."
        },
        "q4": {
          "question": "¿Hay programas para ayudar a pagar la fianza?",
          "answer": "Sí, existen fondos de fianza y organizaciones comunitarias de fianza en muchas áreas. Algunos brindan asistencia a quienes no pueden pagar la fianza. Busque 'fondo de fianza' más su ciudad o estado para encontrar opciones locales."
        }
      },
      "tips": {
        "tip1": "Guarde todos los recibos y documentación de pagos realizados para su caso",
        "tip2": "No pida prestado a prestamistas abusivos ni asuma deudas de alto interés — explore todas las otras opciones primero",
        "tip3": "Si recibe una factura que no puede pagar, contacte a la corte inmediatamente en lugar de ignorarla",
        "tip4": "Pregunte a su abogado sobre opciones de eliminación de antecedentes que podrían ayudar con empleo y vivienda futuros"
      },
      "benefits": {
        "sectionTitle": "Qué pasa con sus beneficios cuando es arrestado",
        "sectionSubtitle": "La reclusión, una condena o un cambio en el hogar pueden afectar cada prestación de manera distinta. Consulte cada programa.",
        "snap": {
          "name": "SNAP (Asistencia Alimentaria)",
          "what": "Quien recibe la mayoría de sus comidas en custodia generalmente no puede participar en SNAP. Los demás miembros elegibles del hogar pueden seguir recibiendo beneficios.",
          "action": "Informe los cambios del hogar según las reglas estatales. Al salir, consulte si debe actualizar el caso o presentar una nueva solicitud."
        },
        "medicaid": {
          "name": "Medicaid",
          "what": "La reclusión por sí sola no termina la elegibilidad para Medicaid. Los servicios cubiertos en custodia son limitados, con excepciones.",
          "action": "Consulte a Medicaid estatal antes o después de salir para verificar su inscripción y restablecer el acceso a la atención."
        },
        "tanf": {
          "name": "TANF (Asistencia en Efectivo)",
          "what": "La ley federal prohíbe la recepción vitalicia de TANF para personas condenadas por ciertos delitos graves relacionados con drogas, aunque muchos estados han optado por no aplicar esta prohibición. Su elegibilidad depende de su estado y la naturaleza de su condena.",
          "action": "Llame al 211 o a su Departamento de Servicios Sociales local para confirmar las reglas de su estado. No asuma que no es elegible sin verificarlo."
        },
        "socialSecurity": {
          "name": "Seguro Social, SSI y SSDI",
          "what": "SSI deja de pagar por cada mes calendario completo en custodia, incluso antes del juicio. Tras 12 meses consecutivos de suspensión, generalmente se necesita una nueva solicitud. SSDI deja de pagar después de una condena y más de 30 días consecutivos de reclusión; los familiares elegibles pueden seguir cobrando sus propias prestaciones.",
          "action": "Notifique a su oficina local del Seguro Social antes o inmediatamente después de su liberación. Lleve sus documentos de liberación. La reactivación puede tardar varias semanas, así que empiece temprano."
        },
        "banking": {
          "name": "Acceso bancario",
          "what": "Si perdió el acceso a una cuenta bancaria, o nunca tuvo una, el depósito directo para beneficios y empleo requiere una cuenta bancaria en la mayoría de los casos.",
          "action": "Las cooperativas de crédito comunitarias y muchos bancos ofrecen cuentas corrientes de 'segunda oportunidad' para personas con problemas financieros pasados. Llame al 211 para encontrar una cerca de usted."
        }
      },
      "courtFees": {
        "sectionTitle": "Tarifas y Multas de la Corte",
        "stateSelector": {
          "label": "Busque las tarifas para su estado",
          "placeholder": "Seleccione un estado",
          "disclaimer": "Estos son rangos generales únicamente. Contacte al secretario de su corte para los montos exactos que aplican a su caso."
        },
        "types": {
          "filing": {
            "title": "Tarifas de Presentación",
            "description": "Se cobran cuando se presenta un caso o un documento a la corte. Aplica en la lectura de cargos y varias audiencias.",
            "note": "Rango típico: $30–$435 dependiendo del tipo de cargo y nivel de la corte."
          },
          "probation": {
            "title": "Tarifas de Supervisión de Libertad Condicional",
            "description": "Tarifas mensuales cobradas mientras está en libertad condicional para cubrir los costos de supervisión. Algunos estados han eliminado estas tarifas para personas de bajos ingresos.",
            "note": "Rango típico: $10–$150 por mes, según el estado (44 estados cobran tarifas de supervisión). Algunos estados han eliminado las tarifas para personas de bajos ingresos. (Fuente: Centro de Justicia de Multas y Tarifas, 2022)"
          },
          "publicDefender": {
            "title": "Tarifas del Defensor Público",
            "description": "Algunos estados cobran una tarifa de solicitud por los servicios del defensor público. No se le puede negar un defensor público únicamente porque no pueda pagar esta tarifa.",
            "note": "Rango: $0–$250 dependiendo del estado y el resultado del caso."
          },
          "restitution": {
            "title": "Restitución",
            "description": "Pago ordenado por la corte a las víctimas para compensar sus pérdidas. Se establece en la sentencia — a diferencia de otras tarifas, no puede ser exonerado, aunque hay planes de pago disponibles.",
            "note": "El monto varía — determinado por el juez según las pérdidas documentadas de la víctima."
          },
          "labFees": {
            "title": "Tarifas de Laboratorio Criminal y Procesamiento",
            "description": "Tarifas por recolección de ADN, pruebas de drogas, procesamiento de detenidos y otros procedimientos. A menudo se agregan automáticamente.",
            "note": "Rango típico: $25–$200 por prueba o procedimiento."
          },
          "surcharges": {
            "title": "Multas y Recargos",
            "description": "Las cortes imponen multas base establecidas por ley, más recargos estatales y del condado obligatorios que pueden multiplicar significativamente la multa base.",
            "note": "En algunos estados, los recargos agregan un 150–300% sobre el monto de la multa base."
          }
        },
        "waiver": {
          "title": "Cómo Obtener una Exoneración de Tarifas",
          "description": "Las cortes deben reducir o exonerar las tarifas si genuinamente no puede pagarlas. Debe pedirlo — rara vez es automático.",
          "steps": [
            "Pida al secretario de la corte un formulario de exoneración de tarifas. Puede llamarse solicitud IFP (In Forma Pauperis) o exoneración por dificultades económicas.",
            "Reúna prueba de ingresos: recibos de pago recientes, una declaración de impuestos o una carta que muestre beneficios (SNAP, SSI, Medicaid, etc.).",
            "Presente el formulario en o antes de su primera audiencia — idealmente lo antes posible.",
            "El umbral varía por estado — comúnmente del 125 al 200% del nivel federal de pobreza, pero algunos tribunales usan umbrales más altos. En caso de duda, solicite y explique su situación."
          ]
        },
        "paymentPlan": {
          "title": "Establecer un Plan de Pago",
          "description": "La mayoría de las cortes permiten planes de pago — pero debe pedirlo, generalmente en la sentencia.",
          "tips": [
            "Solicite un plan de pago en la sentencia, antes de salir de la sala.",
            "Traiga un presupuesto básico escrito que muestre lo que puede pagar cada mes.",
            "Obtenga el cronograma de pagos por escrito y guarde una copia.",
            "Si pierde un pago, contacte a la corte inmediatamente — no espere a que se emita una orden de arresto.",
            "A menudo puede solicitar una modificación si su situación financiera cambia."
          ]
        }
      }
    },
    "courtLogistics": {
      "overview": "Saber qué esperar en su fecha de corte puede ayudar a reducir la ansiedad y asegurar que cause una buena impresión. Aquí hay orientación práctica para navegar las comparecencias en corte.",
      "actions": {
        "findCourt": {
          "title": "Encuentre la ubicación de su corte",
          "description": "Verifique la dirección exacta y el edificio. Muchas áreas tienen múltiples juzgados. Revise sus documentos o llame a la oficina del secretario para confirmar.",
          "timeframe": "Días antes"
        },
        "checkDate": {
          "title": "Confirme su fecha y hora de corte",
          "description": "Verifique dos veces su fecha, hora y número de sala. Llegue 30-45 minutos antes para permitir tiempo para estacionamiento, seguridad y encontrar su sala.",
          "timeframe": "Semana antes"
        },
        "planArrival": {
          "title": "Planifique su llegada",
          "description": "Investigue opciones de estacionamiento, rutas de transporte público y patrones de tráfico. Planifique llegar temprano — llegar tarde puede resultar en una orden de arresto."
        },
        "dressCode": {
          "title": "Vista apropiadamente",
          "description": "Use ropa limpia y conservadora. Ropa casual de negocios es apropiada. Evite shorts, camisetas sin mangas, chancletas, sombreros o ropa con mensajes ofensivos."
        },
        "whatToBring": {
          "title": "Sepa qué traer (y qué no)",
          "description": "Traiga su identificación, cualquier documento de la corte y un cuaderno. Deje armas, bolsas grandes y artículos prohibidos en casa. La mayoría de las cortes prohíben teléfonos celulares en las salas."
        },
        "whatToExpect": {
          "title": "Entienda el proceso",
          "description": "Regístrese con el secretario de la corte cuando llegue. Los casos pueden no escucharse en orden. Sea paciente, permanezca callado y póngase de pie cuando entre el juez."
        }
      },
      "resources": {
        "courtLocator": {
          "description": "Nuestra herramienta para encontrar cortes estatales y federales cerca de usted con direcciones, horarios e información de contacto."
        },
        "usCourts": {
          "description": "Directorio oficial de sitios web de cortes federales con reglas locales, formularios e información de contacto."
        },
        "ncsc": {
          "description": "Información sobre sistemas de cortes estatales incluyendo recursos de autoayuda y guías del proceso judicial."
        },
        "selfHelp": {
          "description": "Muchas cortes tienen centros de autoayuda con personal que puede responder preguntas procedimentales (pero no dar asesoramiento legal)."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Qué pasa si llego tarde a la corte?",
          "answer": "Llegar tarde a la corte es serio. El juez puede emitir una orden de arresto, revocar la fianza o proceder sin usted. Si llega tarde debido a una emergencia, llame al secretario de la corte inmediatamente. Si es posible, haga que alguien comparezca en su nombre para explicar."
        },
        "q2": {
          "question": "¿Puedo llevar mi teléfono a la corte?",
          "answer": "La mayoría de las cortes permiten teléfonos en el edificio pero requieren que estén en silencio o apagados en las salas. Algunas cortes prohíben teléfonos completamente. Verifique las reglas de su corte antes de ir. Nunca use su teléfono en la sala de la corte."
        },
        "q3": {
          "question": "¿Qué debo decirle al juez?",
          "answer": "Diríjase al juez como 'Su Señoría'. Hable clara y cortésmente. Responda las preguntas directamente sin ofrecer información extra. Si no entiende algo, dígalo. Su abogado le guiará sobre qué decir."
        },
        "q4": {
          "question": "¿Pueden los familiares ir a la corte?",
          "answer": "La mayoría de los procedimientos judiciales están abiertos al público, así que la familia puede asistir. Tener personas de apoyo presentes puede ayudar, y los jueces pueden verlo positivamente. Deben seguir las mismas reglas de vestimenta y comportamiento."
        },
        "q5": {
          "question": "¿Qué pasa si necesito un intérprete?",
          "answer": "En las causas penales, los tribunales generalmente proporcionan intérpretes sin costo a quienes los necesitan; las reglas para otros procedimientos varían. La secretaría del tribunal o la oficina de acceso lingüístico puede explicar cómo y cuándo solicitar un intérprete. La disponibilidad y los procedimientos dependen del sistema judicial y del procedimiento. La sección de asistencia lingüística de esta página incluye contactos y recursos para solicitudes."
        }
      },
      "tips": {
        "tip1": "Haga un viaje de práctica en carro o transporte público al juzgado antes de su fecha de corte",
        "tip2": "Traiga algo para leer — puede esperar varias horas antes de que llamen su caso",
        "tip3": "Coma antes de ir — puede que no pueda salir de la sala una vez que comiencen los procedimientos",
        "tip4": "Apague su teléfono completamente antes de entrar a la sala de la corte, no solo siléncielo",
        "tip5": "Si se siente abrumado, está bien pedirle al juez un momento para calmarse"
      },
      "reminders": {
        "sectionTitle": "Recordatorios de Fechas de Tribunal",
        "sectionSubtitle": "Faltar a una fecha de tribunal suele ser un problema logístico, no una elección intencional. Los recordatorios simples hacen una diferencia significativa.",
        "researchNote": "Investigaciones de NYU, Harvard y Stanford encontraron que los recordatorios por mensaje de texto a clientes de defensores públicos redujeron significativamente las órdenes de arresto y la encarcelación previa al juicio. El Bail Project, que proporciona recordatorios y transporte a los clientes, reporta que el 92% de los clientes regresó al tribunal.",
        "servicesTitle": "Servicios de recordatorio disponibles",
        "bailProject": {
          "name": "The Bail Project",
          "desc": "Opera en más de 18 ciudades y proporciona recordatorios de fechas de tribunal y asistencia con transporte. Verifique su sitio para una sucursal local cerca de usted.",
          "url": "https://bailproject.org/"
        },
        "stateCourts": {
          "name": "Portales de Tribunales Estatales",
          "desc": "La mayoría de los sistemas de tribunales estatales ofrecen búsqueda de casos en línea y recordatorios de texto opcionales. Busque el nombre de su estado y 'consulta de caso judicial' para encontrar el portal de su estado."
        },
        "pdOffice": {
          "name": "La Oficina de su Defensor Público",
          "desc": "Pregunte en su primera reunión si la oficina envía recordatorios de citas. Muchas lo hacen."
        },
        "selfHelpTitle": "Pasos simples que funcionan",
        "selfHelpItems": [
          "Configure un recordatorio en el calendario del teléfono 1 semana antes, 2 días antes y la mañana de su fecha de tribunal",
          "Pida a un amigo o familiar de confianza que también le recuerde",
          "Escriba la fecha en un calendario físico en casa",
          "Anote su número de caso, sala del tribunal y nombre del juez junto a la fecha"
        ],
        "guideLabel": "Guía Completa de Fechas de Tribunal",
        "guideDesc": "Una guía completa para confirmar su fecha de tribunal por escrito, configurar recordatorios, encontrar transporte y qué hacer si ha faltado a una fecha."
      },
      "requirements": {
        "sectionTitle": "Lo que puede ser requerido de usted",
        "sectionSubtitle": "Los jueces a menudo imponen condiciones en la fianza, la derivación o las sentencias. Estas secciones explican cómo cumplirlas correctamente — elegir el programa incorrecto es un error común y costoso.",
        "courtOrdered": {
          "title": "Programas ordenados por la corte",
          "context": "Un juez puede requerir que complete un programa como condición de la fianza, derivación o sentencia: educación sobre DUI, manejo de la ira, intervención en violencia doméstica, clases de crianza, entre otros. El detalle clave: el programa debe ser aprobado por la corte. Completar un programa no aprobado no satisface el requisito.",
          "verifyTitle": "Cómo verificar que un programa es aprobado",
          "verifySteps": [
            "Llame a la oficina del secretario de la corte y pregunte específicamente: '¿Está [nombre del programa] aprobado por esta corte para [tipo de cargo]?' Obtenga la respuesta por escrito si es posible.",
            "Pida a su abogado o defensor público que confirme antes de inscribirse — es una verificación rápida que ellos pueden hacer.",
            "No confíe solo en la afirmación del propio programa de que está aprobado por la corte. Verifique directamente con la corte."
          ],
          "enrollTitle": "Preguntas que hacer al llamar para inscribirse",
          "enrollQuestions": [
            "¿Están aceptando nuevos participantes actualmente?",
            "¿Cuál es el costo y ofrecen tarifas según ingresos o exenciones?",
            "¿Cómo documentan y reportan la finalización a la corte?",
            "¿Qué pasa si falto a una sesión?"
          ],
          "completionTitle": "Al completar el programa",
          "completionNote": "La mayoría de los programas emiten un certificado de finalización. Su abogado generalmente presenta este documento ante la corte — confirme con ellos que esto se haya hecho. Guarde una copia para usted."
        },
        "communityService": {
          "title": "Servicio comunitario",
          "context": "Las horas de servicio comunitario son un requisito común en programas de derivación, acuerdos de declaración y sentencias. Las horas realizadas en organizaciones no calificadas no contarán para su requisito.",
          "findTitle": "Cómo encontrar programas calificados",
          "findSteps": [
            "Pregúntele a su oficial de libertad condicional o al secretario de la corte por una lista de organizaciones aprobadas por la corte en su área.",
            "Su defensor público o abogado también puede solicitar esta lista.",
            "Si encuentra una organización por su cuenta, confirme con la corte o su abogado antes de comenzar."
          ],
          "docsTitle": "Documentación que necesitará",
          "docsNote": "La mayoría de los tribunales requieren una carta firmada de la organización en su membrete oficial, confirmando las fechas, horas y tipo de trabajo realizado. Pida esta carta antes de irse el último día.",
          "turnedAwayNote": "Si una organización no puede aceptarle debido a su caso o antecedentes, pregúnteles si conocen otro programa que pueda. Muchos proveedores de servicio comunitario tienen experiencia con participantes ordenados por la corte."
        },
        "propertyRetrieval": {
          "title": "Recuperar sus pertenencias",
          "context": "Tras el arresto, sus pertenencias personales — teléfono, billetera, llaves, efectivo e identificación — se inventarían y retienen en la unidad de evidencias de la estación policial donde fue arrestado. No se retienen en la cárcel ni en el juzgado.",
          "steps": [
            "Llame a la unidad de evidencias o bienes de la estación policial específica donde fue arrestado. Este es un número diferente al de la línea principal de la estación.",
            "Tenga a mano su número de caso o número de registro. Si no lo tiene, proporcione su nombre legal completo y la fecha del arresto.",
            "Pregunte qué identificación debe traer para recoger sus pertenencias. Generalmente se requiere una identificación estatal o pasaporte.",
            "Pregunte sobre el proceso para cualquier efectivo que le hayan tomado — esto a menudo requiere un formulario o solicitud separada."
          ],
          "carTitle": "Si su vehículo fue remolcado",
          "carNote": "Contacte directamente a la empresa de remolque — no a la estación policial. La policía puede decirle qué empresa remolcó el vehículo. Los cargos de almacenamiento se acumulan diariamente; actúe rápido para evitar perder el vehículo.",
          "missingNote": "Si alguna pertenencia falta o está dañada, presente una queja formal ante la estación por escrito lo antes posible. Guarde una copia."
        },
        "idReplacement": {
          "title": "Reemplazar su identificación y documentos",
          "context": "Su identificación estatal o licencia de conducir puede haber sido confiscada, perdida o vencida. Muchos servicios — albergues, programas de beneficios, solicitudes de empleo y bancos — requieren una identificación válida. Reemplazarla temprano elimina una barrera para casi todo lo demás.",
          "items": [
            {
              "name": "Identificación estatal o licencia de conducir",
              "detail": "Visite el Departamento de Vehículos Motorizados (DMV) de su estado en persona o en línea. El costo típico es entre $10 y $30. Muchos estados exoneran esta tarifa si puede demostrar dificultades económicas — pregunte específicamente sobre una exención de tarifa cuando llame."
            },
            {
              "name": "Tarjeta de Seguro Social",
              "detail": "El reemplazo es gratuito. Solicítelo en ssa.gov o visite su oficina local del Seguro Social. Puede reemplazar hasta 3 tarjetas por año y 10 de por vida."
            },
            {
              "name": "Acta de nacimiento",
              "detail": "Contacte la oficina de registros vitales del estado donde nació. Los costos varían. Algunas organizaciones de ayuda legal pueden ayudar a cubrir el costo si el dinero es un obstáculo."
            }
          ],
          "helpNote": "Si el costo es un obstáculo para obtener su identificación, llame al 211 — las organizaciones locales a veces ayudan a cubrir la tarifa o brindan transporte al DMV."
        }
      }
    },
    "mentalHealth": {
      "overview": "Enfrentar desafíos legales es estresante y puede afectar su salud mental. Es normal sentirse ansioso, abrumado o deprimido. Cuidar su salud mental no es un lujo — es esencial para superar este momento difícil.",
      "crisis": {
        "title": "Si Está en Crisis",
        "description": "Si tiene pensamientos de suicidio o autolesión, o está en angustia emocional, hay ayuda disponible 24/7:",
        "hotline": {
          "name": "Línea de Crisis y Suicidio",
          "availability": "24/7, gratis, confidencial"
        },
        "text": {
          "name": "Línea de Crisis por Texto",
          "number": "Envíe HOLA al 741741",
          "instruction": "Envíe HOLA al 741741"
        },
        "chat": {
          "name": "Chat en Línea",
          "link": "988lifeline.org/chat",
          "availability": "24/7, gratis, confidencial"
        }
      },
      "actions": {
        "acknowledge": {
          "title": "Reconozca sus sentimientos",
          "description": "Es normal sentir miedo, enojo, vergüenza o desesperanza. Estos sentimientos no le definen. Reconocerlos es el primer paso para manejarlos."
        },
        "reachOut": {
          "title": "Contacte a alguien de su confianza",
          "description": "No pase por esto solo. Hable con un amigo, familiar, líder religioso o consejero. Compartir su carga puede proporcionar alivio y perspectiva."
        },
        "routine": {
          "title": "Mantenga rutinas diarias",
          "description": "La estructura ayuda. Trate de mantener horarios regulares de sueño, coma bien, haga ejercicio y mantenga rutinas de trabajo o escuela cuando sea posible."
        },
        "counseling": {
          "title": "Considere consejería",
          "description": "Un terapeuta puede proporcionar herramientas para manejar el estrés, ansiedad y depresión. Muchos ofrecen tarifas de escala móvil. Algunos se especializan en clientes que enfrentan problemas legales."
        },
        "limitNews": {
          "title": "Limite el estrés relacionado con el caso",
          "description": "Está bien tomar descansos de pensar en su caso. Establezca límites sobre cuánto tiempo pasa investigando o preocupándose. Confíe en su abogado para manejar los detalles."
        },
        "supportGroup": {
          "title": "Encuentre un grupo de apoyo",
          "description": "Conectarse con otros que han pasado por experiencias similares puede reducir el aislamiento. Busque grupos de apoyo locales o en línea."
        }
      },
      "resources": {
        "lifeline988": {
          "description": "Apoyo de crisis gratuito y confidencial disponible 24/7 por teléfono, texto o chat. Consejeros capacitados ayudan con angustia emocional y pensamientos suicidas."
        },
        "samhsa": {
          "description": "Línea de ayuda gratuita y confidencial para información y referencias de tratamiento de salud mental y abuso de sustancias, disponible 24/7."
        },
        "nami": {
          "description": "La organización de salud mental de base más grande del país que proporciona apoyo, educación y defensa. Los capítulos locales ofrecen grupos de apoyo y recursos."
        },
        "openPath": {
          "description": "Red sin fines de lucro de terapeutas que ofrecen sesiones a tarifas reducidas para quienes no tienen cobertura de seguro adecuada. Consulte las tarifas actuales en openpathcollective.org."
        },
        "sevenCups": {
          "description": "Chat en línea gratuito con oyentes capacitados para apoyo emocional. También ofrece opciones de terapia en línea asequibles."
        },
        "psychToday": {
          "description": "Directorio buscable de terapeutas por ubicación, especialidad y seguro. Muchos listan opciones de escala móvil."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Es normal sentirse tan estresado?",
          "answer": "Sí, absolutamente. Enfrentar cargos penales es una de las experiencias más estresantes de la vida. Ansiedad, problemas para dormir, dificultad para concentrarse y cambios de humor son reacciones comunes. Si los síntomas persisten o empeoran, considere hablar con un profesional de salud mental."
        },
        "q2": {
          "question": "¿Cómo puedo encontrar consejería asequible?",
          "answer": "Las opciones incluyen: centros de salud mental comunitarios (tarifas de escala móvil), Open Path Collective (sesiones a tarifas reducidas — consulte precios actuales en openpathcollective.org), clínicas de capacitación universitarias (tarifas reducidas), programas de asistencia al empleado (si está empleado), y plataformas de terapia en línea. Muchos terapeutas ofrecen escalas móviles — pregunte."
        },
        "q3": {
          "question": "¿Qué pasa si no tengo seguro?",
          "answer": "Los centros de salud mental comunitarios atienden a personas independientemente del seguro. La línea de ayuda de SAMHSA puede conectarle con opciones locales. Las líneas de crisis siempre son gratuitas. Algunas áreas tienen servicios de consejería gratuitos sin cita."
        },
        "q4": {
          "question": "¿El estrés puede afectar mi caso?",
          "answer": "El estrés crónico puede afectar la toma de decisiones y la memoria, dificultando la participación en su defensa. Cuidar su salud mental no es egoísta — le ayuda a estar más presente y efectivo al tratar con su caso."
        }
      },
      "tips": {
        "tip1": "La actividad física — incluso una caminata corta — puede reducir significativamente el estrés y la ansiedad",
        "tip2": "Limite el alcohol y la cafeína, que pueden empeorar la ansiedad e interferir con el sueño",
        "tip3": "Practique ejercicios de respiración simples: inhale por 4 tiempos, sostenga por 4, exhale por 4",
        "tip4": "Escriba sus preocupaciones — sacarlas de su cabeza puede proporcionar alivio",
        "tip5": "Recuerde: su situación actual es temporal. Muchas personas han pasado por esto y han salido adelante"
      }
    },
    "personalHealth": {
      "overview": "Un caso legal puede interrumpir sus rutinas de salud — especialmente si existe la posibilidad de ir a la cárcel. Planificar con anticipación para sus medicamentos y necesidades de salud es uno de los pasos más importantes que puede tomar ahora mismo.",
      "actions": {
        "listMedications": {
          "title": "Haga una lista completa de sus medicamentos",
          "description": "Anote cada medicamento recetado que toma — nombre, dosis, frecuencia y el médico que lo recetó. Incluya vitaminas y suplementos. Guarde una copia con su abogado y un familiar de confianza.",
          "priority": "high",
          "timeframe": "Esta semana"
        },
        "contactDoctor": {
          "title": "Hable con su médico antes de cualquier fecha judicial",
          "description": "Informe a su médico sobre su situación legal. Puede escribir una carta confirmando la necesidad médica, emitir recargas adicionales y aconsejar qué ocurre si se omiten dosis. Esto es especialmente importante para medicamentos psiquiátricos, anticonvulsivos e insulina.",
          "priority": "high",
          "timeframe": "Antes de su próxima fecha en corte"
        },
        "notifyJailHealth": {
          "title": "Notifique al personal de salud del centro de detención al ingresar",
          "description": "Si es detenido, informe al personal médico sobre sus medicamentos lo antes posible durante el registro. Pregunte sobre la política del centro para continuar con las recetas. Los centros de detención están obligados a proporcionar medicamentos médicamente necesarios.",
          "priority": "high"
        },
        "getRefills": {
          "title": "Surta sus recetas antes de fechas importantes",
          "description": "Asegúrese de que sus recetas estén surtidas al menos 30 días antes de cualquier fecha judicial donde sea posible la detención. Pregunte a su farmacia sobre la sincronización de medicamentos para tener todas las recetas en el mismo ciclo de recarga.",
          "priority": "medium",
          "timeframe": "Al menos 30 días antes"
        },
        "substanceSupport": {
          "title": "Busque apoyo para el uso de sustancias si lo necesita",
          "description": "Si el alcohol o las drogas son parte de su situación, ingresar proactivamente a tratamiento puede ayudar a su caso y a su salud. Los tribunales suelen ver favorablemente a los acusados que toman la iniciativa. La línea de ayuda de SAMHSA puede conectarle con programas locales gratuitos.",
          "priority": "medium"
        },
        "medicationStorage": {
          "title": "Entienda qué ocurre con sus medicamentos al ser detenido",
          "description": "Por lo general no puede llevar medicamentos personales a la cárcel — deben pasar por la farmacia del centro o ser entregados por familiares a través de canales oficiales. Su abogado puede ayudarle a entender qué esperar y abogar por la continuidad de sus medicamentos.",
          "priority": "medium"
        },
        "emergencyPhone": {
          "title": "Obtenga un teléfono gratuito si perdió el suyo",
          "description": "El programa federal Lifeline proporciona servicio telefónico gratuito o de bajo costo a personas que califican según sus ingresos o participación en ciertos programas gubernamentales. Un teléfono es esencial para comunicarse con su abogado, asistir a la corte y mantenerse en contacto con su familia. Solicítelo en lifelinesupport.org o llame al 1-800-234-9473.",
          "priority": "low"
        }
      },
      "resources": {
        "lifeline": {
          "name": "Programa Lifeline (Teléfono gratuito)",
          "description": "Programa federal que proporciona servicio telefónico gratuito o con descuento a personas que califican según ingresos o inscripción en Medicaid, SNAP u otros programas de asistencia. Solicítelo en lifelinesupport.org."
        },
        "samhsa": {
          "name": "Línea Nacional de Ayuda de SAMHSA",
          "description": "Línea de ayuda gratuita y confidencial las 24 horas para información sobre uso de sustancias y salud mental, y referencias a tratamiento. Disponible en inglés y español."
        },
        "partnership": {
          "name": "Línea de ayuda de Partnership to End Addiction",
          "description": "Línea de ayuda gratuita para familias con problemas de uso de sustancias — llame, envíe un mensaje de texto o chatee en línea. Orientación basada en evidencia para conectar a sus seres queridos con tratamiento."
        },
        "smartRecovery": {
          "name": "SMART Recovery",
          "description": "Apoyo para la recuperación de adicciones basado en ciencia, sin el modelo de los 12 pasos. Reuniones presenciales y en línea. Gratuito para asistir."
        },
        "nar": {
          "name": "Grupos Familiares Nar-Anon",
          "description": "Apoyo entre pares gratuito para personas afectadas por la adicción de un ser querido. Grupos presenciales y en línea disponibles en todo el país."
        },
        "nami": {
          "name": "NAMI (Alianza Nacional sobre Enfermedades Mentales)",
          "description": "La organización de salud mental más grande del país — los capítulos locales ofrecen grupos de apoyo, educación y defensa. Línea de ayuda de NAMI disponible de lunes a viernes."
        },
        "goodRx": {
          "name": "GoodRx: Ahorro en medicamentos recetados",
          "description": "Herramienta gratuita para comparar precios de medicamentos y encontrar cupones. Puede reducir significativamente los costos de bolsillo si su seguro se ve afectado durante su caso."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Puede la cárcel negarme mis medicamentos?",
          "answer": "No. Las cárceles y prisiones están obligadas por la Octava Enmienda a proporcionar atención médica necesaria, incluidos los medicamentos. Sin embargo, puede haber demoras, sustituciones por equivalentes genéricos o trámites administrativos. Lleve su lista de medicamentos y la carta de su médico al registro. Si le niegan los medicamentos, su abogado puede presentar una moción de emergencia."
        },
        "q2": {
          "question": "¿Qué pasa si tomo sustancias controladas como medicamentos para el TDAH u opioides?",
          "answer": "Las sustancias controladas requieren documentación adicional. Pida a su médico que escriba una carta detallada explicando su diagnóstico y necesidad médica. Algunas instalaciones pueden sustituir por alternativas no controladas — discuta esto con su médico con anticipación. El tratamiento asistido con medicamentos (MAT) para el trastorno por uso de opioides está legalmente protegido."
        },
        "q3": {
          "question": "¿Puede ingresar a tratamiento ayudar a mi caso penal?",
          "answer": "Sí, en muchos casos. Ingresar proactivamente a tratamiento por uso de sustancias, consejería de salud mental o un programa de derivación muestra al tribunal que está asumiendo responsabilidad. Muchas jurisdicciones tienen tribunales de drogas, tribunales de salud mental y programas de derivación que pueden reducir o desestimar los cargos a cambio de completar el tratamiento."
        },
        "q4": {
          "question": "¿Qué pasa si pierdo mi seguro de salud debido a mi caso?",
          "answer": "Perder un trabajo debido a un arresto puede afectar su seguro de salud proporcionado por el empleador. Puede calificar para un Período de Inscripción Especial en el mercado de seguros. Medicaid puede estar disponible si sus ingresos disminuyen. Los centros de salud comunitarios brindan atención según una escala variable sin importar si tiene seguro. GoodRx puede reducir significativamente los costos de medicamentos."
        }
      },
      "tips": {
        "tip1": "Lleve una lista escrita de medicamentos en su billetera — si es detenido, esto ayuda al personal médico durante el registro",
        "tip2": "Pida a su farmacéutico sobre organizadores de pastillas para que su rutina de medicamentos sea más fácil de documentar",
        "tip3": "Si está en un tribunal de drogas o programa de derivación, guarde todos los registros de citas y resultados de pruebas de drogas",
        "tip4": "Las condiciones de salud mental como la depresión y el PTSD son comunes durante casos legales — no espere una crisis para buscar ayuda",
        "tip5": "El sitio findtreatment.gov de SAMHSA le permite buscar programas de tratamiento cercanos por tipo y seguro aceptado"
      },
      "medicationSection": {
        "title": "Preparando Sus Medicamentos",
        "description": "Si existe alguna posibilidad de tiempo en la cárcel — incluso por un período corto — tome estos pasos ahora para proteger su salud.",
        "step1": {
          "title": "Documente todo",
          "body": "Cree una lista escrita de medicamentos con: nombre completo del medicamento, dosis, nombre y teléfono del médico que lo recetó, nombre y teléfono de la farmacia, y su diagnóstico o una descripción general. Guarde una copia en su billetera, dé una a su abogado y deje una con un familiar de confianza."
        },
        "step2": {
          "title": "Obtenga una carta de su médico",
          "body": "Pida a su médico que escriba una carta en papel membretado confirmando sus diagnósticos y medicamentos como médicamente necesarios. Esta carta puede presentarse al ingresar a la cárcel, a su abogado y al tribunal. Para condiciones de salud mental y crónicas, esto es especialmente importante."
        },
        "step3": {
          "title": "Surta las recetas antes de las fechas judiciales",
          "body": "No deje que las recetas venzan antes de una fecha judicial donde sea posible la detención. Pida un suministro de 90 días si su seguro lo permite. Si el costo es una preocupación, use GoodRx o pida muestras a su médico."
        }
      },
      "treatmentConnection": {
        "sectionTitle": "Conectarse a Tratamiento Antes de su Fecha en el Tribunal",
        "sectionSubtitle": "Inscribirse en un programa relevante antes de la sentencia puede influir en cómo un juez ve su caso. Los tribunales generalmente ven favorablemente a los acusados que toman medidas hacia el tratamiento o la estabilización por cuenta propia.",
        "whyTitle": "Por qué esto importa",
        "whyBody": "En casos de drogas y algunos otros tipos de cargos, los jueces y fiscales consideran regularmente si un acusado ya se ha inscrito en tratamiento al decidir entre la encarcelación y alternativas. Una carta de un programa confirmando su fecha de inscripción es algo que su abogado puede presentar en cualquier audiencia. Incluso estar en lista de espera y documentar que solicitó ingreso tiene peso.",
        "checklistTitle": "Antes de su próxima fecha en el tribunal",
        "checklistItems": [
          "Contacte al menos un programa relevante (tratamiento de drogas, asesoramiento de salud mental o manejo de la ira)",
          "Pregunte si aceptan participantes involucrados en casos judiciales",
          "Obtenga una carta en su papel membretado confirmando su fecha de inscripción o solicitud",
          "Entregue esa carta a su abogado lo antes posible",
          "Si un programa tiene lista de espera, pida una carta confirmando su lugar en ella. Los tribunales reconocen que solicitó aunque no haya comenzado aún."
        ],
        "findTitle": "Encontrar programas",
        "findSamhsaLabel": "SAMHSA: findtreatment.gov",
        "findSamhsa": "El localizador de tratamientos de SAMHSA (findtreatment.gov) es la base de datos nacional más completa de instalaciones licenciadas de tratamiento de drogas y salud mental. Ingrese su código postal para encontrar programas cerca de usted y filtre por tipo de pago (Medicaid, escala móvil, gratuito).",
        "findSamhsaNote": "La disponibilidad y los tiempos de espera cambian con frecuencia. Llame para confirmar antes de contar con un programa específico.",
        "find211": "211 (llamada o texto) lo conecta con recursos locales de tratamiento y a menudo puede encontrar programas con cupos disponibles más rápido que una búsqueda en internet.",
        "findAttorney": "Pregunte a su abogado o defensor público si tienen relaciones con programas locales. Muchos abogados defensores saben qué programas ven favorablemente los jueces en su condado.",
        "findCourt": "Si tiene tratamiento ordenado por el tribunal como condición de fianza o desviación, confirme con su abogado qué proveedores están aprobados por el tribunal antes de inscribirse.",
        "angerTitle": "Programas de manejo de la ira",
        "angerBody": "No existe una base de datos nacional de proveedores de manejo de la ira. Los programas aprobados por el tribunal varían por condado y a veces por juez. Contacte al secretario del tribunal o a su abogado para preguntar si su condado tiene una lista de proveedores aprobados. Antes de inscribirse en cualquier programa, confirme que es aceptable para el tribunal.",
        "angerQuestionsLabel": "Preguntas para hacer a cualquier proveedor de manejo de la ira:",
        "angerQuestions": [
          "¿Proporciona una carta de finalización con formato para presentación ante el tribunal?",
          "¿Están reconocidos o aprobados por los tribunales de este condado?",
          "¿Cuántas sesiones requiere el programa y cuál es el horario?"
        ],
        "scriptTitle": "Qué decir cuando llama a un programa",
        "scriptBody": "Hola, mi nombre es [su nombre]. Actualmente estoy involucrado en un asunto legal y estoy buscando inscribirme en [tratamiento de drogas / asesoramiento de salud mental / manejo de la ira]. ¿Aceptan participantes involucrados en casos judiciales? ¿Aceptan [Medicaid / tarifas en escala móvil / pago propio]? Si me inscribo, ¿puede proporcionarme una carta en su papel membretado confirmando mi fecha de inscripción y el nombre del programa para mi abogado?",
        "letterTitle": "Solicitud de documentación de inscripción",
        "letterLabel": "Carta solicitando confirmación de inscripción",
        "letterBody": "[Fecha]\n\nA: [Nombre del Programa]\nAsunto: Confirmación de Inscripción para Procedimiento Legal\n\nActualmente estoy inscrito en [o: solicitando ingreso a] su programa [nombre del programa]. Estoy involucrado en un procedimiento legal y mi abogado ha solicitado confirmación escrita de mi inscripción.\n\nPor favor proporcione una carta en papel membretado de su organización que incluya:\n- Mi nombre completo\n- La fecha en que comenzó mi inscripción (o mi fecha de solicitud)\n- El nombre y descripción del programa\n- Fecha esperada de finalización, si corresponde\n\nGracias,\n[Su Nombre]\n[Su Número de Teléfono]",
        "attorneyTitle": "Informar a su abogado",
        "attorneyLabel": "Mensaje para su abogado",
        "attorneyBody": "Hola [Nombre del Abogado], quería informarle que me he [inscrito en / solicitado] [Nombre del Programa], un programa de [tratamiento de drogas / salud mental / manejo de la ira]. Comencé el [fecha] / estoy en lista de espera desde [fecha]. Estoy obteniendo una carta de confirmación de ellos para compartirla con usted. Por favor hágame saber si necesita un formato específico.",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir"
      }
    },
    "transportation": {
      "overview": "Su caso puede afectar su capacidad para conducir o moverse, pero no tiene por qué paralizar su vida. Entender el estado de su licencia, planificar alternativas y comunicarse proactivamente con quienes dependen de usted le ayudará a seguir adelante.",
      "actions": {
        "checkLicense": {
          "title": "Verifique el estado de su licencia de inmediato",
          "description": "Ciertos cargos — especialmente DUI, manejo imprudente u ofensas relacionadas con la conducción — pueden desencadenar una suspensión administrativa de la licencia, a veces antes de la condena. Contacte al DMV de su estado por teléfono o en línea para confirmar su estado actual.",
          "timeframe": "Inmediatamente",
          "priority": "high"
        },
        "hardshipLicense": {
          "title": "Pregunte sobre una licencia restringida o de necesidad",
          "description": "Muchos estados permiten solicitar una licencia restringida para fines esenciales — trabajo, comparecencias ante el tribunal, citas médicas o llevar a los niños a la escuela. Su abogado puede ayudarle a solicitarla.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "planCourtTravel": {
          "title": "Planifique cómo llegar al tribunal",
          "description": "Faltar a una fecha en el tribunal tiene consecuencias graves — se puede emitir una orden de arresto y revocar su fianza. Priorice el transporte al tribunal. Tenga un plan alternativo en caso de que su plan principal falle.",
          "priority": "high"
        },
        "notifyDependents": {
          "title": "Avise a quienes dependen de usted para transporte",
          "description": "Si lleva a sus hijos a la escuela, comparte el auto con compañeros de trabajo o transporta a familiares, hágales saber que su situación ha cambiado. Deles tiempo para hacer otros arreglos.",
          "priority": "medium"
        },
        "exploreAlternatives": {
          "title": "Investigue transporte público y opciones de viaje compartido",
          "description": "Busque rutas, horarios y tarifas de autobuses y trenes locales. Las aplicaciones de viaje compartido (Lyft, Uber) y taxis pueden cubrir las brechas. Muchas comunidades también tienen programas de transporte voluntario — llame al 211 para preguntar.",
          "priority": "medium"
        },
        "budgetTransport": {
          "title": "Incluya los costos de transporte en su presupuesto",
          "description": "Los viajes compartidos, pases de autobús y estacionamiento pueden sumarse rápidamente. Inclúyalos en su planificación financiera. Pregúntele a su abogado si hay asistencia de transporte disponible en programas locales.",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "Cómo Comunicar Cambios de Transporte",
        "sectionDescription": "Estas plantillas le ayudan a informar a su empleador, familia u otros sobre cambios de transporte — sin compartir detalles sobre su situación legal.",
        "tipLabel": "Consejo",
        "personalizeNote": "Reemplace el texto [entre corchetes] con su propia información antes de enviar.",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir",
        "emailTemplates": {
          "title": "Plantillas de Correo Electrónico",
          "employer": {
            "label": "Correo al Empleador — Ajuste de Horario",
            "subject": "Asunto: Ajuste Temporal de Horario — [Fecha(s)]",
            "body": "Estimado/a [Nombre del Gerente / Recursos Humanos],\n\nQuería avisarle con anticipación que actualmente estoy resolviendo un asunto personal relacionado con el transporte y es posible que necesite hacer ajustes temporales a mi horario en [fecha(s)].\n\nEstoy comprometido/a a cumplir con mis responsabilidades y planeo:\n• Llegar en transporte público o en un viaje organizado a las [hora]\n• Avisarle de inmediato si hay algún cambio\n• Compensar cualquier tiempo perdido según sea necesario\n\nAgradezco su comprensión. Por favor hágame saber si necesita algo de mi parte.\n\nAtentamente,\n[Su Nombre]\n[Su Cargo]"
          },
          "family": {
            "label": "Mensaje a Familiar o Amigo — Pidiendo un Aventón",
            "subject": "",
            "body": "Hola [Nombre],\n\nEspero que estés bien. Te escribo porque estoy pasando por una situación personal y mi transporte está afectado temporalmente. Quería preguntarte si podrías ayudarme a llegar a [tribunal / trabajo / una cita] el [fecha] alrededor de las [hora].\n\nEntiendo completamente si no estás disponible — no hay ninguna presión. Si puedes ayudar, lo agradecería mucho y con gusto te devuelvo el favor cuando lo necesites.\n\nHázme saber. Muchas gracias.\n\n[Tu Nombre]"
          }
        },
        "callScripts": {
          "title": "Guiones para Llamadas Telefónicas",
          "description": "Si necesita llamar al DMV sobre el estado de su licencia, este guión le puede ayudar.",
          "dmv": {
            "label": "Llamando al DMV Sobre su Licencia",
            "script": "Buenos días/tardes. Mi nombre es [Su Nombre] y el número de mi licencia de conducir es [número de licencia].\n\nEstoy llamando para:\n1. Confirmar el estado actual de mi licencia\n2. Saber si hay alguna suspensión o restricción pendiente\n3. Preguntar sobre el proceso para solicitar una licencia restringida o de necesidad si fuera necesario\n\n¿Podría revisar mi expediente e indicarme cuáles son mis opciones?\n\n[Si dicen que hay una suspensión pendiente o activa:]\nGracias. ¿Puede indicarme qué pasos debo seguir y si debo presentar una solicitud de licencia de necesidad? ¿Hay algún formulario disponible en su sitio web?"
          },
          "tips": {
            "label": "Consejos para la Llamada",
            "items": {
              "tip1": "Tenga listo su número de licencia, número de Seguro Social y fecha de nacimiento antes de llamar",
              "tip2": "Tome notas de todo lo que le digan — pida el nombre de la persona con quien habló",
              "tip3": "Solicite que le envíen las instrucciones por escrito o confirme que puede encontrarlas en línea",
              "tip4": "Comparta lo que aprenda con su abogado — puede afectar la estrategia de su caso"
            }
          }
        }
      },
      "resources": {
        "ncmm": {
          "description": "Recurso nacional para soluciones de transporte, incluyendo programas que ayudan a personas con movilidad limitada a acceder a viajes para citas médicas, legales y esenciales."
        },
        "transit": {
          "description": "Use Google Maps, Transit App o el sitio web de transporte de su ciudad para encontrar rutas de autobús y tren. La mayoría ofrece horarios en tiempo real y planificación de viajes."
        },
        "unitedWay": {
          "description": "Llame o envíe un mensaje al 211 para conectarse con programas locales de asistencia de transporte, redes de conductores voluntarios y recursos comunitarios."
        },
        "lyft": {
          "description": "Medicaid cubre el transporte médico no urgente (NEMT) gratuito para miembros elegibles — incluyendo traslados a citas médicas, diálisis y salud mental. Comuníquese con la oficina de Medicaid de su estado o llame al 211 para coordinar un viaje."
        },
        "dmv": {
          "description": "El sitio web del DMV de su estado es donde puede verificar el estado de su licencia, solicitar una licencia de necesidad o restringida, y entender el proceso de reinstalación."
        },
        "benefits": {
          "description": "BenefitsCheckup.org puede ayudarle a identificar programas locales de asistencia de transporte para los que puede calificar según su situación."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Pueden suspender mi licencia antes de ser condenado/a?",
          "answer": "Sí. Para ciertos cargos — especialmente DUI u ofensas relacionadas con la conducción — el DMV puede suspender su licencia administrativamente antes de cualquier condena penal. Generalmente tiene una ventana corta (a menudo 7 a 10 días desde el arresto) para solicitar una audiencia con el DMV. Contacte a su abogado de inmediato si enfrenta cargos relacionados con la conducción."
        },
        "q2": {
          "question": "¿Qué es una licencia de necesidad o restringida?",
          "answer": "Una licencia restringida le permite conducir solo para propósitos específicos durante un período de suspensión — típicamente trabajo, escuela, citas médicas y audiencias judiciales. No todos los estados las ofrecen para todos los tipos de ofensas, y la elegibilidad puede depender de su historial de conducción. Su abogado o el DMV pueden guiarle en el proceso de solicitud."
        },
        "q3": {
          "question": "¿Qué pasa si conducir es parte de mi trabajo?",
          "answer": "Si su trabajo requiere conducir — incluyendo entrega, viaje compartido o transporte comercial — una suspensión puede amenazar directamente su sustento. Informe a su abogado de inmediato. Para los titulares de licencias de conducir comerciales (CDL), las reglas son más estrictas y las consecuencias pueden ser más graves."
        },
        "q4": {
          "question": "¿Cómo me aseguro de llegar al tribunal si no puedo conducir?",
          "answer": "Planifique con anticipación y tenga un plan alternativo. Las opciones incluyen: aplicaciones de viaje compartido (Lyft, Uber), transporte público, un familiar o amigo de confianza, o organizaciones locales sin fines de lucro que ofrecen asistencia de transporte. Nunca dependa de una sola opción. Faltar al tribunal puede resultar en una orden de arresto."
        }
      },
      "tips": {
        "tip1": "Nunca conduzca con la licencia suspendida — los nuevos cargos empeorarán significativamente su situación",
        "tip2": "Informe a su abogado sobre cualquier restricción de conducción; pueden ser relevantes para las condiciones de fianza o la estrategia del caso",
        "tip3": "Llame al 211 para preguntar sobre programas gratuitos o subsidiados de transporte en su comunidad para citas médicas o legales",
        "tip4": "Mantenga aplicaciones de viaje compartido descargadas y con fondos disponibles como respaldo para llegar al tribunal a tiempo"
      }
    },
    "childcare": {
      "overview": "El bienestar y la seguridad de sus hijos son lo más importante. Esta guía le ayuda a organizar las necesidades de sus hijos, identificar cuidadores de confianza, comunicarse con escuelas y proveedores, y asegurarse de que nada importante se pase por alto — para que pueda concentrarse en su caso sabiendo que sus hijos están bien cuidados.",
      "actions": {
        "needsSheet": {
          "title": "Cree una hoja de referencia para los cuidadores de su hijo",
          "description": "Anote todo lo que un cuidador necesita saber: medicamentos y dosis, alergias alimentarias y a medicamentos, horario escolar, rutina diaria, contactos de emergencia, nombre y número del pediatra, y cualquier necesidad o preferencia especial. Guarde una copia accesible y déle una a su cuidador.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "confirmCaregiver": {
          "title": "Identifique y confirme a su cuidador de confianza",
          "description": "Hable con la persona (o personas) que pueden intervenir si usted no está disponible. Asegúrese de que entiendan lo que se necesita, estén genuinamente dispuestos y disponibles, y tengan toda la información necesaria. Identifique también un cuidador alternativo por si el principal no puede.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "notifySchool": {
          "title": "Notifique a la escuela o guardería de su hijo",
          "description": "Las escuelas y guarderías necesitan saber quién está autorizado para recoger a su hijo y a quién contactar en caso de emergencia. Actualice el contacto de emergencia y la persona autorizada para recoger lo antes posible. No necesita explicar su situación legal — solo comunique la logística.",
          "priority": "high"
        },
        "scheduleAppointments": {
          "title": "Revise las citas médicas y dentales próximas",
          "description": "Revise el calendario de su hijo para ver si hay controles de rutina, visitas de seguimiento, citas de terapia o vacunas próximas. Agéndelas ahora o informe a su cuidador cómo manejarlas. No perder la atención médica durante un período de incertidumbre es importante para todos.",
          "priority": "medium"
        },
        "talkToChild": {
          "title": "Tenga una conversación adecuada para la edad con su hijo",
          "description": "Los niños perciben cuando algo está mal, incluso cuando no se dice nada. Una breve y calmada tranquilización hace mucho bien. No necesita compartir detalles legales — enfóquese en el mensaje de que están seguros, amados, y que los adultos en su vida están manejando las cosas. Los niños más pequeños necesitan un lenguaje muy sencillo; los mayores pueden necesitar un poco más.",
          "priority": "medium"
        },
        "knowCustodyRules": {
          "title": "Conozca sus derechos y obligaciones de custodia",
          "description": "Si hay una orden de custodia vigente, revise lo que le exige. Cualquier cambio en los arreglos de custodia — temporal o permanente — debe involucrar comunicación con el otro padre y, idealmente, a su abogado. No haga cambios informales a una orden de custodia formal sin orientación legal.",
          "priority": "medium"
        }
      },
      "needsCard": {
        "sectionTitle": "Tarjeta de Referencia para el Cuidado del Niño",
        "sectionDescription": "Complete esta tarjeta y dé una copia al cuidador de su hijo. Tener esta información por escrito — no solo comunicada verbalmente — hace una diferencia real en una emergencia.",
        "printInstructions": "Imprima esta tarjeta y complétela a mano, o copie las indicaciones en un documento y compártalo digitalmente.",
        "copyButton": "Copiar Plantilla",
        "copied": "¡Copiado!",
        "printButton": "Imprimir Tarjeta",
        "template": "TARJETA DE REFERENCIA PARA EL CUIDADO DEL NIÑO\n——————————————————————————\nNombre completo del niño: ___________________________\nFecha de nacimiento: ___________________________\nNombre de la escuela / guardería: ___________________________\nGrado / Salón: ___________________________\nMaestro/a / Proveedor: ___________________________\nTeléfono de la escuela: ___________________________\n\nPEDIATRA / MÉDICO\nNombre: ___________________________\nTeléfono: ___________________________\nSeguro médico: ___________________________\nNúmero de miembro / Ubicación de la tarjeta: ___________________________\n\nMEDICAMENTOS\n(Nombre, dosis, hora del día)\n1. ___________________________\n2. ___________________________\n3. ___________________________\n\nALERGIAS\nAlimentos: ___________________________\nMedicamentos: ___________________________\nOtros: ___________________________\n\nCONTACTOS DE EMERGENCIA (además del padre/madre)\n1. Nombre: _______________ Parentesco: _______________ Teléfono: _______________\n2. Nombre: _______________ Parentesco: _______________ Teléfono: _______________\n\nRUTINA DIARIA\nMañana: ___________________________\nDespués de la escuela: ___________________________\nHora de dormir: ___________________________\n\nNOTAS ESPECIALES\n(Plan educativo, notas de conducta, objetos de consuelo, preferencias)\n___________________________\n___________________________\n\nCONTACTO DEL PADRE/MADRE\nNombre: ___________________________\nTeléfono: ___________________________\nCorreo electrónico: ___________________________"
      },
      "commsSection": {
        "sectionTitle": "Cómo Comunicarse con los Cuidadores de su Hijo",
        "sectionDescription": "Estas plantillas le ayudan a actualizar a escuelas, guarderías y proveedores de salud de manera clara y profesional — protegiendo el cuidado de su hijo sin necesidad de compartir detalles sobre su situación legal.",
        "tipLabel": "Consejo",
        "personalizeNote": "Reemplace el texto [entre corchetes] con su propia información antes de enviar.",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir",
        "emailTemplates": {
          "title": "Plantillas de Correo Electrónico",
          "school": {
            "label": "Nota a la Escuela — Actualización de Contacto de Emergencia",
            "subject": "Asunto: Actualización de Contacto de Emergencia — [Nombre Completo del Niño], Grado [X]",
            "body": "Estimado/a [Nombre del Maestro/a / Oficina de la Escuela],\n\nLe escribo para actualizar la información de contacto de emergencia de mi hijo/a, [Nombre Completo del Niño] (Grado [X], en la clase de [Nombre del Maestro/a]).\n\nA partir de ahora, el contacto de emergencia principal debe ser:\n\nNombre: [Nombre Completo del Cuidador]\nRelación con el niño: [ej. abuela, tía, amigo/a de la familia]\nTeléfono: [Teléfono del Cuidador]\nCorreo: [Correo del Cuidador]\n\n[Nombre del Cuidador] también está autorizado/a para recoger a [Nombre del Niño] de la escuela.\n\nSi no puede comunicarse conmigo, por favor contacte directamente a [Nombre del Cuidador]. Sigo disponible en [su número de teléfono] y haré todo lo posible por responder con prontitud.\n\nGracias por el cuidado que brindan a [Nombre del Niño]. Por favor hágame saber si hay algún formulario que deba completar.\n\nAtentamente,\n[Su Nombre]\n[Su Número de Teléfono]"
          },
          "daycare": {
            "label": "Correo a la Guardería — Arreglo Temporal de Cuidador",
            "subject": "Asunto: Actualización Temporal de Cuidador — [Nombre del Niño]",
            "body": "Estimado/a [Nombre del Cuidador / Director/a],\n\nEspero que este mensaje le encuentre bien. Quería avisarle que [Nombre del Niño] será dejado y/o recogido por [Nombre Completo del Cuidador] ([parentesco, ej. tía]) durante los próximos [período de tiempo, ej. dos a cuatro semanas].\n\n[Nombre del Cuidador] está completamente autorizado/a para:\n• Dejar y recoger a [Nombre del Niño]\n• Recibir actualizaciones sobre el día de [Nombre del Niño]\n• Tomar decisiones sobre el cuidado de [Nombre del Niño] si no se puede comunicar conmigo\n\nPuede ser contactado/a en: [teléfono del cuidador] / [correo del cuidador]\n\nLa rutina, necesidades alimentarias e instrucciones especiales de [Nombre del Niño] permanecen iguales. He compartido toda la información relevante con [Nombre del Cuidador] para asegurar una transición sin inconvenientes.\n\nEstoy disponible en [su número / correo] para cualquier pregunta. Gracias por el cuidado continuo — significa mucho para mí.\n\nAtentamente,\n[Su Nombre]"
          },
          "doctor": {
            "label": "Carta al Pediatra — Autorizando a un Cuidador",
            "subject": "Asunto: Representante Autorizado para el Cuidado de [Nombre del Niño] — [Su Nombre]",
            "body": "Estimado/a [Nombre del Doctor/a / Personal de la Oficina],\n\nLe escribo para informarle que he autorizado a [Nombre Completo del Cuidador] ([parentesco con el niño, ej. abuela]) para acompañar a mi hijo/a [Nombre Completo del Niño] (Fecha de Nacimiento: [fecha]) a citas médicas y para dar consentimiento de atención de rutina en mi nombre durante mi indisponibilidad temporal.\n\n[Nombre del Cuidador] puede ser contactado/a en: [teléfono] / [correo]\n\nPor favor actualice sus registros en consecuencia. Si se requiere un formulario de autorización firmado, envíemelo a [su correo / dirección postal] y lo devolveré lo antes posible.\n\nGracias por la maravillosa atención que brindan a [Nombre del Niño]. Aprecio su flexibilidad en este momento.\n\nAtentamente,\n[Su Nombre]\n[Su Número de Teléfono]\n[Su Correo Electrónico]"
          }
        }
      },
      "resources": {
        "childCareAware": {
          "description": "Organización sin fines de lucro nacional que ayuda a las familias a encontrar cuidado infantil de calidad y asequible. Busque proveedores en su área y conozca las opciones de asistencia financiera."
        },
        "childWelfare": {
          "description": "Centro de recursos del gobierno de EE.UU. que ofrece orientación para familias sobre bienestar infantil, cuidado temporal y crianza durante momentos difíciles."
        },
        "unitedWay": {
          "description": "Llame o envíe un mensaje al 211 para conectarse con referencias de cuidado infantil de emergencia, servicios de apoyo familiar y recursos comunitarios locales."
        },
        "headStart": {
          "description": "Programa federal de primera infancia que proporciona educación gratuita, atención médica y servicios de apoyo familiar para niños elegibles desde el nacimiento hasta los 5 años."
        },
        "parentHelp": {
          "description": "Línea de ayuda nacional para padres en crisis que ofrece recursos para familias bajo estrés. Especialistas capacitados pueden conectarle con servicios locales."
        },
        "childSupport": {
          "description": "La agencia de cumplimiento de manutención infantil de su estado puede proporcionar información sobre obligaciones, modificaciones y cumplimiento si la manutención infantil es una preocupación."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Necesito decirle a la escuela de mi hijo sobre mi situación legal?",
          "answer": "No está obligado/a a compartir detalles de su caso legal con la escuela de su hijo. Lo importante es mantener actualizada la información de contacto de emergencia y la persona autorizada para recoger al niño, para que siempre esté seguro y bien atendido. Una simple actualización en la oficina de la escuela es todo lo que se necesita."
        },
        "q2": {
          "question": "¿Qué pasa si comparto la custodia con el otro padre/madre?",
          "answer": "Cualquier cambio en los horarios de custodia o de crianza debe seguir su orden de custodia existente e idealmente involucrar comunicación con el co-padre/madre. No haga cambios informales a un arreglo de custodia formal sin hablar primero con su abogado — hacerlo podría tener consecuencias legales no deseadas."
        },
        "q3": {
          "question": "¿Podría mi arresto o cargos afectar mis derechos de custodia?",
          "answer": "Depende de la naturaleza de los cargos y su arreglo actual. Asegurarse proactivamente de que sus hijos estén bien atendidos y que sus rutinas se mantengan puede demostrar paternidad responsable. Si tiene preocupaciones sobre las implicaciones de custodia, consulte con un abogado de derecho familiar. Su defensor público maneja el caso penal, pero puede referirle a alguien."
        },
        "q4": {
          "question": "¿Qué pasa si mi hijo tiene necesidades médicas o de desarrollo especiales?",
          "answer": "Asegúrese de que el cuidador tenga instrucciones por escrito, medicamentos actuales, el plan de educación individualizada (IEP) o plan de atención si corresponde, protocolos de emergencia e información de contacto de todos los proveedores de salud. Considere redactar una carta de autorización médica firmada para que el cuidador pueda dar consentimiento en una emergencia. La oficina del médico de su hijo puede indicarle qué formulario requieren."
        }
      },
      "tips": {
        "tip1": "Déle a su cuidador instrucciones por escrito — no solo verbales — para que nada se olvide en un momento de estrés",
        "tip2": "Guarde una copia de la tarjeta de seguro médico de su hijo y documentos importantes con el cuidador",
        "tip3": "Informe a su abogado que tiene hijos pequeños — puede ser relevante para las condiciones de fianza, la sentencia y los servicios de apoyo disponibles",
        "tip4": "Mantener las rutinas diarias de sus hijos tanto como sea posible es una de las mejores cosas que puede hacer por su sentido de seguridad",
        "tip5": "Si le preocupa la intervención del bienestar infantil, hable con su abogado pronto — puede ayudarle a entender sus derechos y qué medidas proactivas tomar"
      }
    },
    "housing": {
      "overview": "Un caso legal puede crear incertidumbre real sobre su hogar — a través de renta atrasada, preocupaciones sobre el contrato de arrendamiento, o el miedo a lo que viene. Pero usted tiene más derechos y más opciones de lo que puede sentir en este momento. Esta guía le ayuda a entender dónde se encuentra, tener conversaciones honestas con personas en su red de apoyo, y conectarse con organizaciones que pueden brindar ayuda real.",
      "actions": {
        "reviewLease": {
          "title": "Lea su contrato de arrendamiento y conozca sus derechos",
          "description": "Lea su contrato detenidamente — especialmente cualquier cláusula sobre cargos o condenas penales. Un arresto por sí solo generalmente no es motivo de desalojo. La mayoría de los contratos requieren una condena real, y aun así el arrendador debe seguir un proceso legal formal. Saber lo que dice realmente su contrato le pone en una posición más sólida.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "talkLandlord": {
          "title": "Anticípese a cualquier dificultad con la renta — comuníquese con su arrendador pronto",
          "description": "Si prevé no poder pagar o pagar tarde la renta debido a ingresos reducidos o costos legales, comuníquese antes de que suceda. Los arrendadores son mucho más propensos a trabajar con inquilinos que se comunican proactivamente que con aquellos que guardan silencio. Un mensaje breve y honesto sobre una dificultad temporal — sin detalles legales — puede abrir la puerta a un plan de pago o período de gracia.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "knowEvictionProcess": {
          "title": "Entienda el proceso de desalojo — toma tiempo y usted tiene derechos",
          "description": "Recibir un aviso de retraso o incluso uno de desalojo no es el fin. Su arrendador no puede sacarlo, cambiar sus cerraduras ni cortar los servicios sin una orden judicial. Tiene derecho a responder a cualquier solicitud de desalojo y a buscar ayuda legal antes de una audiencia. No se vaya voluntariamente sin entender sus opciones.",
          "priority": "high"
        },
        "talkNetwork": {
          "title": "Comuníquese con alguien en su red personal",
          "description": "Un familiar o amigo de confianza puede estar dispuesto a ayudar — con un lugar temporal para quedarse, ayuda con la renta, o apoyo moral mientras resuelve las cosas. Muchas personas quieren ayudar pero no saben cómo ofrecerse. Ser específico sobre lo que necesita les facilita decir que sí. Las plantillas a continuación pueden ayudarle a iniciar esa conversación con dignidad.",
          "priority": "medium"
        },
        "applyAssistance": {
          "title": "Solicite programas de asistencia de renta de emergencia",
          "description": "Muchas ciudades, condados y organizaciones sin fines de lucro tienen fondos de asistencia de renta de emergencia disponibles. Llame al 211 o visite 211.org para encontrar programas cerca de usted. Solicite lo antes posible — muchos programas tienen fondos limitados y listas de espera. No necesita haber recibido un aviso de desalojo para solicitar.",
          "priority": "medium"
        },
        "tenantLegalAid": {
          "title": "Contacte a una organización de ayuda legal para inquilinos",
          "description": "Si se amenaza con desalojo o ya se ha presentado uno, puede haber ayuda legal gratuita o de bajo costo disponible. Los abogados de inquilinos pueden asesorarle sobre sus derechos, ayudarle a responder a solicitudes de desalojo y representarle en audiencias. Muchas organizaciones de ayuda legal priorizan los casos de vivienda porque un hogar estable es la base de todo lo demás.",
          "priority": "medium"
        }
      },
      "networkSection": {
        "sectionTitle": "Cómo Hablar con su Red de Apoyo",
        "sectionDescription": "Pedir ayuda puede sentirse difícil — pero la mayoría de las personas en su vida quieren apoyarle y solo necesitan saber cómo. Estas plantillas le dan un punto de partida para conversaciones honestas y dignas sobre lo que necesita ahora mismo.",
        "tipLabel": "Recuerde",
        "personalizeNote": "Reemplace el texto [entre corchetes] con sus propios datos antes de enviar. No necesita compartir información sobre su caso legal — enfóquese en la solicitud práctica.",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir",
        "emailTemplates": {
          "title": "Mensajes Escritos",
          "friendFamily": {
            "label": "Mensaje a Familiar o Amigo — Pidiendo Apoyo Temporal",
            "subject": "Asunto: Pasando por un momento difícil — me gustaría tu apoyo",
            "body": "Hola [Nombre],\n\nEspero que estés bien. Te escribo porque estoy pasando por una situación personal difícil y realmente podría usar algo de apoyo.\n\nQuería preguntarte si [podrías tener un cuarto disponible donde pueda quedarme unas semanas / podrías ayudarme con la renta este mes / podríamos hablar pronto sobre mis opciones]. Entiendo completamente si no es posible — solo quería preguntarle a alguien en quien confío.\n\nEstoy haciendo todo lo que puedo para superar esto y tengo un plan, pero las cosas están ajustadas ahora mismo. Cualquier ayuda significaría mucho.\n\nPuedo hablar más por teléfono o en persona si es más fácil. Y por supuesto, si alguna vez hay algo que pueda hacer por ti, no dudes en pedirlo.\n\nGracias por estar en mi vida.\n\n[Tu Nombre]"
          },
          "landlordHardship": {
            "label": "Mensaje al Arrendador — Aviso sobre una Dificultad Temporal",
            "subject": "Asunto: Dificultad Financiera Temporal — [Su Unidad/Dirección]",
            "body": "Estimado/a [Nombre del Arrendador / Administrador de la Propiedad],\n\nLe escribo para informarle que estoy atravesando una dificultad financiera temporal y quería ser transparente con usted sobre mi situación antes de que se convierta en un problema sin comunicación.\n\nSiempre he procurado pagar a tiempo y tengo la intención de cumplir con mis obligaciones bajo nuestro contrato de arrendamiento. Actualmente estoy [trabajando para resolver la situación / buscando asistencia / esperando que las cosas se estabilicen aproximadamente para (fecha)].\n\nMe gustaría preguntar si podríamos hablar sobre un arreglo a corto plazo — como un breve período de gracia o un plan de pago temporal — mientras resuelvo esto. Estoy comprometido/a a hacer las cosas bien y quiero manejar esto de manera responsable.\n\nPuede comunicarse conmigo al [su número de teléfono] o [su correo electrónico] y estoy disponible para hablar cuando le sea conveniente. Gracias por su consideración.\n\nAtentamente,\n[Su Nombre]\n[Número de Unidad / Dirección]\n[Fecha]"
          },
          "landlordPaymentPlan": {
            "label": "Carta al Arrendador — Solicitud de Plan de Pago Formal",
            "subject": "Asunto: Solicitud de Plan de Pago — [Su Unidad/Dirección]",
            "body": "Estimado/a [Nombre del Arrendador / Administrador de la Propiedad],\n\nLe escribo para solicitar formalmente un plan de pago para [la cantidad adeudada / mi próxima renta] debido a una dificultad financiera temporal que estoy atravesando.\n\nLe propongo el siguiente arreglo:\n• [Fecha]: Pago de $[monto]\n• [Fecha]: Pago de $[monto]\n• [Fecha]: Saldo restante de $[monto]\n\nEstoy comprometido/a con este plan y con mantener mi arrendamiento en buen estado. Apreciaría su acuerdo por escrito a este arreglo para que ambos tengamos un registro claro.\n\nGracias por su disposición a trabajar conmigo. Valoro mi arrendamiento aquí y quiero resolver esto de una manera que funcione para ambos. Puede contactarme al [su teléfono / correo] si desea hablar más.\n\nAtentamente,\n[Su Nombre]\n[Número de Unidad / Dirección]\n[Fecha]"
          }
        },
        "callScripts": {
          "title": "Guiones para Llamadas Telefónicas",
          "description": "A veces una llamada telefónica es más fácil que un mensaje escrito. Estos guiones le dan un marco para no tener que improvisar lo que va a decir.",
          "network": {
            "label": "Llamando a un Familiar o Amigo",
            "script": "Hola [Nombre], ¿tienes unos minutos para hablar?\n\nEstoy pasando por un momento difícil — no quiero entrar en todos los detalles, pero las cosas están complicadas financieramente y estoy trabajando para resolverlo.\n\nQuería comunicarme con alguien en quien confío. Quería preguntarte si [podrías tener espacio para que me quede temporalmente / hay alguna manera en que puedas ayudarme con la renta / podríamos sentarnos a hablar sobre algunas opciones juntos].\n\nEntiendo completamente si no estás en posición de ayudar — solo no quería no preguntar. Eres alguien en quien confío y sé que yo querría saberlo si la situación fuera al revés.\n\n[Pausa y escucha]\n\nGracias por escucharme. Significa mucho."
          },
          "landlord": {
            "label": "Llamando a su Arrendador",
            "script": "Hola, le llama [Su Nombre] de la unidad [número / su dirección]. ¿Es buen momento para hablar unos minutos?\n\nQuería llamarle directamente porque creo en ser transparente. Estoy pasando por una situación personal temporal y me preocupa [la renta de este mes / un pago próximo]. No quería quedarme en silencio — quería comunicarme con usted con anticipación.\n\nEspero que podamos encontrar algo — incluso una breve prórroga o un plan de pago — mientras resuelvo las cosas. He sido un inquilino/a confiable y quiero seguir siéndolo.\n\n¿Estaría dispuesto/a a hablar sobre las opciones? También puedo hacer un seguimiento por escrito con una propuesta específica si eso le resulta más útil."
          },
          "tips": {
            "label": "Consejos Antes de Hacer la Llamada",
            "items": {
              "tip1": "Anote los puntos clave que quiere transmitir antes de llamar — le ayudará a mantener la calma y la claridad",
              "tip2": "No necesita explicar su situación legal a nadie — enfóquese en la necesidad práctica",
              "tip3": "Si el arrendador dice que no a un plan de pago, pregunte cuáles son sus opciones — y haga un seguimiento por escrito",
              "tip4": "Después de cualquier llamada con su arrendador, envíe un breve correo electrónico resumiendo lo que se habló — esto crea un registro"
            }
          }
        }
      },
      "resources": {
        "unitedWay": {
          "description": "Llame o envíe un mensaje al 211 para conectarse con programas locales de asistencia de renta de emergencia, ayuda con servicios públicos y servicios de vivienda en su área. Es la manera más rápida de encontrar lo que está disponible localmente."
        },
        "era": {
          "description": "El programa federal de Asistencia de Renta de Emergencia distribuye fondos a través de gobiernos locales y organizaciones sin fines de lucro. Use el localizador de HUD para encontrar el programa que sirve su área."
        },
        "nlihc": {
          "description": "La Coalición Nacional de Vivienda para Personas de Bajos Ingresos ofrece guías estado por estado sobre programas de asistencia de renta y recursos sobre derechos de vivienda."
        },
        "hud": {
          "description": "Los consejeros de vivienda aprobados por HUD ofrecen asesoramiento gratuito o de bajo costo sobre asistencia de renta, cómo evitar el desalojo y cómo navegar los desafíos de vivienda. Disponibles a nivel nacional."
        },
        "tenantLegal": {
          "description": "Muchas áreas tienen ayuda legal gratuita para inquilinos en casos de desalojo. Busque 'ayuda legal para inquilinos' más su ciudad, o contacte a su organización local de asistencia legal."
        },
        "benefits": {
          "description": "BenefitsCheckup.org le ayuda a identificar programas federales, estatales y locales para los que puede calificar — incluida asistencia de vivienda, ayuda con servicios públicos y apoyo alimentario."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Puede mi arrendador desalojarme porque fui arrestado/a?",
          "answer": "En la mayoría de los casos, un arresto por sí solo no es un motivo válido para el desalojo. La mayoría de los contratos de arrendamiento requieren una condena penal, y aun así solo si se relaciona con conductas que afectan la propiedad u otros inquilinos. Su arrendador debe seguir el proceso formal de desalojo a través de los tribunales — no puede sacarlo, cambiar sus cerraduras ni cortar los servicios sin una orden judicial. Lea su contrato y contacte a una organización de ayuda legal para inquilinos si recibe cualquier aviso."
        },
        "q2": {
          "question": "Ya estoy atrasado/a en la renta. ¿Es demasiado tarde para obtener ayuda?",
          "answer": "No es demasiado tarde. Contacte a su arrendador y busque asistencia de renta al mismo tiempo. Muchos arrendadores prefieren un plan de pago a un largo proceso de desalojo. Los programas de asistencia de renta de emergencia pueden ayudar incluso después de emitido un aviso de retraso. Llame al 211 hoy para encontrar qué hay disponible en su área — cuanto antes actúe, más opciones tiene."
        },
        "q3": {
          "question": "Recibí un aviso de desalojo. ¿Tengo que irme?",
          "answer": "No. Un aviso de desalojo inicia un proceso legal — no significa que tenga que irse de inmediato. Tiene derecho a responder a la solicitud de desalojo en el tribunal, solicitar una audiencia y buscar asistencia legal. Muchos casos se resuelven mediante planes de pago o negociación antes de que se emita una orden judicial. No se vaya voluntariamente antes de entender sus opciones. Contacte a una organización de ayuda legal para inquilinos lo antes posible."
        },
        "q4": {
          "question": "¿Puede un arrendador negarme la vivienda o rechazar mi solicitud por mis cargos?",
          "answer": "Posiblemente, pero las protecciones varían según la ubicación. Muchas jurisdicciones tienen leyes que limitan cuándo los arrendadores pueden considerar antecedentes penales — por ejemplo, restringiendo la consideración de arrestos versus condenas, o requiriendo una evaluación individual. Las directrices de HUD limitan el uso de antecedentes penales en viviendas con asistencia federal. Una organización local de ayuda legal para inquilinos puede decirle qué protecciones aplican en su área."
        }
      },
      "tips": {
        "tip1": "Siempre comuníquese con su arrendador por escrito — el correo electrónico está bien — para tener un registro de lo que se dijo y acordó",
        "tip2": "Guarde copias de todos los recibos de renta, confirmaciones de pago y su contrato de arrendamiento en un lugar seguro",
        "tip3": "Si recibe cualquier aviso de su arrendador, respóndale — ignorarlo lleva a un fallo en rebeldía que hace las cosas mucho más difíciles",
        "tip4": "Los programas de asistencia de renta de emergencia a menudo tienen fondos limitados — solicite tan pronto como sepa que puede necesitar ayuda, no después de ya haberse atrasado",
        "tip5": "Pedir ayuda es una señal de fortaleza, no de debilidad — la mayoría de las personas en su vida quieren apoyarle si saben lo que se necesita"
      }
    },
    "familyCare": {
      "overview": "Si usted es el cuidador principal de un padre anciano, un familiar con discapacidad u otro dependiente, su situación legal no cambia las necesidades de ellos — pero puede afectar su capacidad para satisfacerlas. Esta guía le ayuda a organizar el cuidado de su dependiente, obtener apoyo de su red personal, comunicarse claramente con los proveedores y encontrar recursos comunitarios — para que pueda navegar su caso sabiendo que la persona que cuida está en buenas manos.",
      "actions": {
        "needsSheet": {
          "title": "Anote las necesidades de cuidado de su dependiente",
          "description": "Cree una referencia escrita que cubra todo lo que otro cuidador necesitaría saber: necesidades de asistencia diaria, medicamentos y dosis, requisitos alimentarios, necesidades de movilidad o cognitivas, citas programadas, contactos de emergencia e información de seguro. Este documento es lo más importante que puede preparar — es lo que hace posible que alguien más pueda intervenir.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "identifyCaregiver": {
          "title": "Identifique y confirme a alguien que pueda intervenir",
          "description": "Piense en quién en su vida — un hermano/a, otro familiar, un amigo cercano o vecino — podría asumir un papel temporal de cuidador. Tenga una conversación directa con ellos sobre lo que implica el papel y si están dispuestos y disponibles. Sea específico. Identifique una segunda persona como respaldo. Las personas a menudo quieren ayudar pero necesitan que se les pida claramente.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "notifyProviders": {
          "title": "Notifique a los proveedores de salud de su dependiente sobre los cambios",
          "description": "Pregunte a cada proveedor cómo autorizar al cuidador suplente a recibir información médica. Nombrar un contacto no otorga autoridad para consentir tratamientos. Revise el poder médico, la tutela o la autorización para cuidar a un menor. Medicare tiene su propia autorización de divulgación.",
          "priority": "high"
        },
        "contactAAA": {
          "title": "Contacte a su Agencia Local de Área en Envejecimiento",
          "description": "Las Agencias de Área en Envejecimiento (AAA) son organizaciones locales financiadas para conectar a las familias con auxiliares de salud a domicilio, entrega de comidas, transporte, programas de día para adultos, cuidado de relevo y más. Están diseñadas específicamente para situaciones como la suya. Llame al 211 o al Localizador de Cuidado para Adultos Mayores (1-800-677-1116) para encontrar su AAA local.",
          "priority": "medium"
        },
        "respiteCare": {
          "title": "Pregunte sobre programas de cuidado de relevo",
          "description": "El cuidado de relevo proporciona atención profesional temporal para su dependiente para que otro cuidador pueda descansar. Algunos programas ofrecen cuidado de relevo en el hogar; otros proporcionan estancias cortas en centros de día para adultos o instalaciones de cuidado. Muchos programas son gratuitos o subsidiados. Su AAA local puede ayudarle a encontrar lo que está disponible.",
          "priority": "medium"
        },
        "legalDocuments": {
          "title": "Revise cualquier documento de autoridad legal que posea",
          "description": "Si tiene poder notarial, tutela, o es representante o administrador de beneficios para su dependiente, entienda lo que esos documentos autorizan — y hable con su abogado sobre si se necesitan medidas de contingencia en caso de que esté temporalmente menos disponible. En la mayoría de los casos estos permanecen válidos, pero vale la pena confirmarlo.",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "Cómo Comunicar los Cambios en el Cuidado",
        "sectionDescription": "Estas plantillas le ayudan a pedir ayuda a familiares y amigos, y a actualizar a los proveedores de atención — claramente y sin tener que compartir detalles sobre su situación legal.",
        "tipLabel": "Recuerde",
        "personalizeNote": "Reemplace el texto [entre corchetes] con sus propios datos antes de enviar. No necesita explicar su situación legal a nadie — enfóquese en lo que el cuidador o proveedor necesita saber.",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir",
        "emailTemplates": {
          "title": "Mensajes Escritos",
          "primaryHelper": {
            "label": "Mensaje a Familiar — Pidiéndole que Intervenga",
            "subject": "Asunto: Necesito tu ayuda con el cuidado de [Mamá / Papá / Nombre]",
            "body": "Hola [Nombre],\n\nEspero que estés bien. Te escribo porque estoy pasando por una situación personal difícil y necesito ayuda para asegurarme de que [Mamá / Papá / Nombre] esté bien cuidado/a mientras la resuelvo.\n\nEsperaba que estuvieras dispuesto/a a asumir el papel de cuidador/a principal temporalmente — [durante las próximas semanas / a partir del (fecha)]. Esto es lo que implicaría día a día:\n\n• [Tarea principal, ej. asegurarse de que tome sus medicamentos a las 8am y 8pm]\n• [Tarea principal, ej. preparar o recoger las comidas]\n• [Tarea principal, ej. llevar a terapia física los martes]\n• Prepararé una referencia escrita completa con todos los detalles, contactos y rutinas\n\nSé que es mucho pedir. No lo pediría si no confiara completamente en ti y si tuviera otra opción. Por favor dime si podemos hablar — incluso una llamada corta me ayudaría a sentir que las cosas están cubiertas.\n\nGracias por ser alguien a quien puedo acudir.\n\n[Tu Nombre]"
          },
          "secondaryHelper": {
            "label": "Mensaje a Otro Familiar — Pidiendo un Papel de Apoyo",
            "subject": "Asunto: ¿Podrías ayudar con [Nombre] mientras manejo algo?",
            "body": "Hola [Nombre],\n\nEstoy pasando por un momento difícil y estoy tratando de asegurarme de que [Mamá / Papá / Nombre] tenga buena cobertura mientras lo resuelvo.\n\n[Nombre del otro familiar] está interviniendo como cuidador/a principal, pero espero que puedas ayudar con algunas cosas específicas:\n\n• [Tarea específica, ej. pasar los fines de semana]\n• [Tarea específica, ej. recoger las recetas cuando sea necesario]\n• [Tarea específica, ej. ser contacto de respaldo si surge algo]\n\nHe preparado una referencia escrita con todas las rutinas, medicamentos y contactos de [Nombre] que compartiré contigo. Solo quiero asegurarme de que haya un sistema de apoyo sólido.\n\nSé que tu tiempo es valioso y agradezco lo que puedas ofrecer.\n\n[Tu Nombre]"
          },
          "provider": {
            "label": "Carta al Proveedor de Salud — Notificando Cambio Temporal de Cuidador",
            "subject": "Asunto: Cambio Temporal en el Contacto de Cuidador — [Nombre Completo del Dependiente]",
            "body": "Estimado/a [Nombre del médico / Proveedor / Coordinador de atención]:\n\nTemporalmente tendré menos disponibilidad como cuidador/a y contacto de [Nombre completo de la persona a mi cuidado] (Fecha de nacimiento: [fecha]).\n\nContacto suplente propuesto a partir del [fecha]:\nNombre: [Nombre completo del cuidador]\nRelación: [relación]\nTeléfono: [teléfono del cuidador]\nCorreo electrónico: [correo del cuidador]\n\nPor favor, explique su procedimiento para actualizar los contactos, permitir que alguien acompañe a la persona a las citas y compartir información médica con un cuidador suplente. Indique qué formularios o documentos existentes necesita y quién debe dar su consentimiento o firmar.\n\nExplique también qué autoridad o documentación adicional se necesitaría para que alguien pudiera consentir un tratamiento. Esta carta no autoriza por sí sola el acceso a expedientes médicos ni otorga autoridad para tomar decisiones de atención médica.\n\nPuede contactarme en [su teléfono / correo] para coordinar estos arreglos.\n\nGracias por su ayuda.\n\nAtentamente,\n[Su nombre]\n[Su teléfono]\n[Su correo]"
          }
        },
        "callScripts": {
          "title": "Guiones para Llamadas Telefónicas",
          "description": "Estos guiones le dan un punto de partida para dos de las llamadas más importantes que puede necesitar hacer.",
          "family": {
            "label": "Llamando a un Familiar para Pedir Ayuda",
            "script": "Hola [Nombre], ¿tienes unos minutos? Necesito hablar contigo sobre algo importante.\n\nEstoy pasando por una situación personal difícil y me preocupa asegurarme de que [Mamá / Papá / Nombre] esté bien cuidado/a mientras la resuelvo.\n\nQuiero preguntarte si estarías dispuesto/a a intervenir como cuidador/a principal — o al menos ser un apoyo principal — durante [unas semanas / a partir del (fecha)]. Sé que es mucho pedir. Prepararía todo por escrito para que tengas toda la información que necesitas.\n\n[Pausa y dale espacio para responder]\n\nEntiendo completamente si esto no es posible ahora. Incluso saber quién podría estar disponible me ayudaría a elaborar el plan. ¿Hay alguien más en la familia que crees que podría ayudar?\n\nSolo quiero que [Nombre] esté bien cuidado/a, y tú eres alguien en quien confío."
          },
          "aaa": {
            "label": "Llamando a la Agencia de Área en Envejecimiento (o al 211)",
            "script": "Hola, mi nombre es [Su Nombre] y llamo porque soy el/la cuidador/a principal de [mi madre / mi padre / un familiar] y estoy pasando por una situación personal que puede afectar temporalmente mi capacidad de proporcionar cuidado.\n\nEstoy tratando de entender qué servicios o programas podrían estar disponibles para ayudar con:\n• [Auxiliar de salud a domicilio / apoyo de cuidado en el hogar]\n• [Entrega de comidas]\n• [Transporte a citas médicas]\n• [Cuidado de relevo temporal]\n\n¿Puede decirme qué programas están disponibles en [ciudad/condado] y si mi [familiar] podría calificar?\n\n[Tome notas de lo que digan y pida números de teléfono o sitios web relevantes]"
          },
          "tips": {
            "label": "Consejos Antes de Hacer la Llamada",
            "items": {
              "tip1": "Tenga lista la información básica de su dependiente: nombre, edad, condiciones de salud y necesidades actuales de cuidado",
              "tip2": "No necesita explicar su situación legal a las agencias de cuidado — puede simplemente decir que es un cuidador que necesita apoyo temporal",
              "tip3": "Pregunte específicamente sobre tarifas según ingresos, cobertura de Medicaid y programas gratuitos — los costos varían mucho",
              "tip4": "Después de una llamada útil, pida que le envíen información por correo electrónico — le ayuda a recordar y compartir con otros"
            }
          }
        }
      },
      "resources": {
        "hipaaSharing": {
          "name": "HHS: información compartida con familiares y amigos",
          "description": "Explica cuándo los proveedores pueden compartir información relacionada con los cuidados, incluso sin autorización escrita en ciertas circunstancias."
        },
        "healthRepresentatives": {
          "name": "HHS: representantes personales",
          "description": "Explica cómo la autoridad para tomar decisiones médicas y la ley estatal afectan el acceso del representante a información médica."
        },
        "medicareDisclosure": {
          "name": "Medicare: autorización para divulgar información médica (CMS-10106)",
          "description": "Formulario oficial para permitir que Medicare comparta información médica personal con una persona designada. No otorga autoridad para decidir sobre tratamientos."
        },
        "eldercareLocator": {
          "description": "Servicio nacional gratuito que conecta a los cuidadores con Agencias Locales de Área en Envejecimiento, que ofrecen atención domiciliaria, programas de comidas, transporte, servicios de día para adultos y apoyo para cuidadores."
        },
        "aarp": {
          "description": "La Línea de Apoyo para Cuidadores de AARP ofrece apoyo individual gratuito, orientación y referencias para cuidadores que navegan situaciones difíciles."
        },
        "can": {
          "description": "La Red de Acción de Cuidadores ofrece educación, apoyo entre pares y conexiones a recursos para cuidadores familiares en todo tipo de situaciones de cuidado."
        },
        "archRespite": {
          "description": "La Red Nacional de Relevo ayuda a los cuidadores a encontrar programas locales de cuidado de relevo — atención temporal profesional para su dependiente para que usted pueda atender sus propias necesidades."
        },
        "unitedWay": {
          "description": "Llame o envíe un mensaje al 211 para conectarse con programas locales de salud en el hogar, entrega de comidas, transporte y apoyo para cuidadores. La manera más rápida de encontrar lo que está disponible cerca de usted."
        },
        "benefits": {
          "description": "BenefitsCheckup.org puede ayudarle a identificar programas para los que su dependiente puede calificar — incluyendo atención domiciliaria de Medicaid, asistencia alimentaria y apoyo para servicios públicos."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Qué pasa si soy la única persona que puede cuidar a mi dependiente?",
          "answer": "No está tan solo/a como puede sentirse ahora. Las Agencias de Área en Envejecimiento, el 211 y las organizaciones sin fines de lucro comunitarias existen específicamente para intervenir cuando los cuidadores principales tienen una interrupción. Medicaid puede cubrir servicios de auxiliar en el hogar. Los programas de cuidado de relevo pueden proporcionar atención profesional a corto plazo. Comience con una llamada al 211 o al Localizador de Cuidado para Adultos Mayores (1-800-677-1116) — pueden mapear lo que está disponible localmente."
        },
        "q2": {
          "question": "¿Necesito decirles a los proveedores de atención sobre mi situación legal?",
          "answer": "Una actualización de cuidados puede centrarse en la disponibilidad, un contacto suplente propuesto y los cambios en la rutina. Por sí sola, no otorga acceso a información médica ni autoridad para consentir tratamientos. El paciente o un representante autorizado puede tener que completar los formularios del proveedor. HIPAA también permite compartir cierta información relacionada con los cuidados con familiares o amigos si el paciente acepta o no se opone, o si el proveedor considera que beneficia a un paciente que no está disponible o no puede dar su consentimiento. La autoridad para tomar decisiones es distinta y depende de la ley estatal y del poder médico, la tutela o la autorización para cuidar a un menor que corresponda. La autorización de divulgación de Medicare se refiere a información de Medicare, no a decisiones de tratamiento."
        },
        "q3": {
          "question": "¿Qué pasa si mi dependiente recibe beneficios que yo administro para ellos?",
          "answer": "Si usted es el representante pagador de los beneficios del Seguro Social, un representante autorizado de Medicaid, o administra otros beneficios gubernamentales en nombre de su dependiente, hable con su abogado para entender las implicaciones. En la mayoría de los casos estos arreglos permanecen intactos, pero si su disponibilidad cambia significativamente, puede valer la pena establecer un plan de contingencia."
        },
        "q4": {
          "question": "Tengo poder notarial para mi dependiente. ¿Afecta mi caso legal eso?",
          "answer": "En la mayoría de los casos, un poder notarial sigue siendo válido independientemente de su propia situación legal, a menos que un tribunal específicamente dictamine lo contrario. Sin embargo, debe confirmarlo con su abogado según sus documentos específicos y jurisdicción. Si hay alguna incertidumbre, su abogado puede asesorarle sobre si se debe establecer un agente de respaldo o un arreglo alternativo."
        }
      },
      "tips": {
        "tip1": "Anote todo sobre el cuidado de su dependiente — rutinas, preferencias, particularidades — para que quien intervenga pueda hacerlo bien y con confianza",
        "tip2": "Un cuidador temporal con instrucciones escritas claras es mucho más efectivo que uno que tiene que averiguarlo sobre la marcha",
        "tip3": "Llame al 211 o al Localizador de Cuidado para Adultos Mayores para encontrar servicios locales — se especializan exactamente en este tipo de situación y a menudo pueden moverse rápidamente",
        "tip4": "Informe a su abogado que es el cuidador principal — puede ser relevante para las condiciones de fianza, la programación de audiencias y las consideraciones de sentencia",
        "tip5": "Continuar cuidando a su dependiente, incluso en un momento difícil, es algo de lo que estar orgulloso/a — y hacer un plan para su cuidado es una de las cosas más responsables que puede hacer ahora mismo"
      }
    },
    "reputation": {
      "overview": "Los cargos — incluso los pendientes — pueden sentirse como si lo definieran ante el mundo. No es así. Usted no es sus cargos, y muchas personas navegan esto con sus relaciones, carreras y comunidades intactas. Esta guía le ayuda a entender qué hay realmente en su expediente público, tomar control de las conversaciones que elige tener, y planificar la protección y reconstrucción de su reputación a lo largo del tiempo.",
      "actions": {
        "controlNarrative": {
          "title": "Decida a quién le cuenta — y qué dice",
          "description": "Compartir información con familiares o amistades es una decisión personal. Las solicitudes de empleo, licencias y otros trámites pueden tener reglas específicas. Revise qué puede preguntarse legalmente y qué registros abarca la pregunta.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "understandRecord": {
          "title": "Entienda qué hay realmente en su expediente público ahora mismo",
          "description": "Los registros de arresto pueden o no aparecer en verificaciones de antecedentes dependiendo de su estado. Un cargo pendiente no es una condena. Muchos estados restringen a los empleadores de considerar arrestos que no resultaron en condena. Saber exactamente qué aparece — y qué dicen las leyes de su estado al respecto — le permite responder con precisión y confianza cuando le pregunten.",
          "timeframe": "Esta semana",
          "priority": "high"
        },
        "socialMedia": {
          "title": "Pause y revise sus redes sociales",
          "description": "Cualquier cosa publicada públicamente puede encontrarse, capturarse en pantalla y malinterpretarse. Durante su caso, evite publicar sobre la situación, su frustración, o cualquier cosa emocionalmente cargada. Revise sus publicaciones existentes y la configuración de privacidad. Su abogado debe asesorarle sobre algo específico — pero la regla general es: en caso de duda, no publique.",
          "priority": "high"
        },
        "prepareResponse": {
          "title": "Prepare una respuesta calmada y breve para cuando surja el tema",
          "description": "Profesionalmente — para verificaciones de antecedentes, preguntas de empleadores o divulgaciones de licencias — estar preparado/a con una respuesta medida y objetiva es mucho mejor que que le tomen desprevenido/a. No necesita dar demasiadas explicaciones. Una declaración breve de que su caso está pendiente y lo está manejando responsablemente suele ser suficiente. Los guiones a continuación pueden ayudarle a practicar.",
          "priority": "medium"
        },
        "documentPositives": {
          "title": "Recopile documentación de su carácter positivo",
          "description": "Los registros de empleo, evaluaciones de desempeño, participación voluntaria, vínculos comunitarios, premios y referencias de carácter importan — tanto para su caso como para su reputación a largo plazo. Ahora es un buen momento para comenzar a recopilarlos. Las cartas de carácter de personas que le conocen bien pueden tener un peso real tanto ante jueces como ante empleadores.",
          "priority": "medium"
        },
        "planRecordRelief": {
          "title": "Planifique la eliminación de registros después de su caso",
          "description": "Dependiendo de su resultado y su estado, puede ser elegible para la eliminación (expungement), el sellado de registros u otras formas de alivio de registros después de que su caso se resuelva. Estas pueden limitar significativamente lo que aparece en futuras verificaciones de antecedentes. Pregúntele a su abogado con anticipación, o contacte a una organización de asistencia legal — muchas ofrecen servicios gratuitos de eliminación de registros.",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "Cómo Manejar Estas Conversaciones",
        "sectionDescription": "Algunos de los momentos más difíciles no están en el tribunal — son cuando alguien que conoce se entera. Estas plantillas le dan el lenguaje para las conversaciones que no planeó, para que no se quede buscando palabras.",
        "tipLabel": "Recuerde",
        "personalizeNote": "Usted controla cuánto comparte y con quién. Estas plantillas son puntos de partida — ajuste el nivel de detalle según su comodidad y su relación con la persona.",
        "copyButton": "Copiar al Portapapeles",
        "copied": "¡Copiado!",
        "printButton": "Imprimir",
        "emailTemplates": {
          "title": "Mensajes Escritos",
          "closeFriend": {
            "label": "Mensaje a un Amigo Cercano — Contándoselo en Sus Propios Términos",
            "subject": "Asunto: Algo que quería que escucharas directamente de mí",
            "body": "Hola [Nombre],\n\nQuería escribirte porque prefiero que lo escuches de mí que de otra persona.\n\nEstoy enfrentando una situación legal en este momento. No voy a entrar en todos los detalles, pero quiero que sepas que la estoy tomando en serio y trabajando en ella con mi abogado. Este ha sido uno de los períodos más difíciles de mi vida y estoy haciendo lo mejor que puedo para manejarlo responsablemente.\n\nNo busco lástima — simplemente no quería que hubiera una barrera entre nosotros, y confío en ti. Si tienes preguntas, estoy dispuesto/a a hablar, aunque hay límites en lo que puedo compartir ahora mismo.\n\nSobre todo, solo quería que lo supieras. Tener personas de mi lado significa todo.\n\n[Tu Nombre]"
          },
          "professional": {
            "label": "Si un empleador pregunta por un caso pendiente",
            "subject": "Asunto: Regarding Background Check Results — [Su Nombre]",
            "body": "Estimado/a [Gerente de Contratación / Departamento de Recursos Humanos],\n\nLe escribo para abordar el asunto legal pendiente que puede aparecer en los resultados de mi verificación de antecedentes.\n\nQuiero ser transparente: actualmente enfrento [un cargo / cargos] que estoy contestando con la asistencia de asesoría legal. El asunto no está resuelto y no puedo compartir detalles específicos en este momento. Quiero enfatizar que este es un caso pendiente — no una condena — y estoy comprometido/a a resolverlo a través del proceso legal apropiado.\n\nHe desempeñado [a un alto nivel / con integridad / responsablemente] en mi vida profesional y estoy dispuesto/a a proporcionar referencias que puedan hablar de mi carácter y ética de trabajo. Agradecería la oportunidad de hablar sobre esto más si lo considera necesario.\n\nGracias por su consideración.\n\nAtentamente,\n[Su Nombre]\n[Su Información de Contacto]"
          },
          "mugshot": {
            "label": "Solicitud de Eliminación de una Foto de Arresto o Registro de un Sitio Web",
            "subject": "Asunto: Solicitud de Eliminación — [Su Nombre Completo] — [Fecha de Arresto]",
            "body": "Hola:\n\nSolicito que retiren mi fotografía de arresto de [URL]. El nombre en el registro es [nombre] y la fecha de arresto es [fecha]. Les agradecería que me confirmaran por escrito cuando la hayan retirado.\n\nGracias,\n[Nombre]"
          }
        },
        "callScripts": {
          "title": "Guiones para Conversaciones",
          "description": "Estos le dan un marco para algunas de las conversaciones más incómodas — para que esté preparado/a en lugar de ser tomado/a por sorpresa.",
          "unexpected": {
            "label": "Cuando Alguien lo Menciona Inesperadamente",
            "script": "Si un compañero de trabajo, conocido o alguien que no conoce bien lo menciona:\n\n\"Agradezco que lo menciones. Es una situación que estoy manejando y realmente no quiero entrar en los detalles — pero estoy bien y lo estoy tomando en serio. Apreciaría que lo mantuviéramos entre nosotros.\"\n\n— o, si quiere cerrar el tema rápidamente —\n\n\"Realmente no puedo hablar de eso ahora mismo. Espero que lo entiendas.\"\n\nNo le debe a nadie una explicación. Una respuesta calmada y breve indica que está tranquilo/a y no invita a más discusión."
          },
          "interview": {
            "label": "Abordarlo en una Entrevista de Trabajo o con un Empleador",
            "script": "Si le preguntan directamente sobre un resultado de verificación de antecedentes o cargos:\n\n\"Sí, hay un asunto legal pendiente que quiero abordar directamente. Es un caso abierto que estoy contestando con asesoría legal — no ha sido resuelto y no ha habido condena. Estoy comprometido/a a manejarlo a través del proceso apropiado.\n\nLo que puedo decirle es que no refleja cómo me conduzco profesional o personalmente, y estoy dispuesto/a a proporcionar referencias que puedan hablar de ello. No quiero que sea una sorpresa para usted, y aprecio la oportunidad de abordarlo directamente.\"\n\nLuego haga una pausa. Deje que respondan. No dé demasiadas explicaciones."
          },
          "tips": {
            "label": "Principios para Todas Estas Conversaciones",
            "items": {
              "tip1": "Breve y calmado/a siempre es más efectivo que extenso y defensivo — dar demasiadas explicaciones puede empeorar las cosas",
              "tip2": "Nunca tiene que compartir más de lo que se siente cómodo/a — 'No puedo entrar en detalles ahora mismo' es una respuesta completa",
              "tip3": "Los cargos son alegaciones, no condenas — tiene derecho a decirlo claramente y con precisión",
              "tip4": "Después de la conversación, anote lo que se dijo y cuándo — especialmente en contextos profesionales donde pueda ser relevante más adelante"
            }
          }
        }
      },
      "resources": {
        "recordClear": {
          "description": "Asistencia legal gratuita para la eliminación y el sellado de registros en muchos estados. Busque por estado las organizaciones que ofrecen servicios gratuitos de alivio de registros."
        },
        "nelp": {
          "description": "El Proyecto Nacional de Derecho Laboral publica guías estado por estado sobre las leyes de 'ban the box' y las restricciones para empleadores sobre el uso de registros penales en decisiones de contratación."
        },
        "eeoc": {
          "description": "La EEOC proporciona orientación sobre cuándo los empleadores pueden y no pueden usar los resultados de verificaciones de antecedentes penales bajo la ley federal antidiscriminación."
        },
        "mugRemoval": {
          "description": "Puede solicitar la retirada al editor. El Código Civil de California § 1798.91.1 prohíbe a los editores cubiertos cobrar a la persona por retirar la foto. Esa disposición no exige retirarla ni fija un plazo."
        },
        "repDefender": {
          "description": "Los servicios de gestión de reputación en línea pueden ayudar a suprimir o eliminar resultados de búsqueda perjudiciales. Los costos varían — las opciones gratuitas incluyen solicitudes directas a sitios web y motores de búsqueda."
        },
        "lawHelp": {
          "description": "LawHelp.org le conecta con asistencia legal gratuita para la eliminación, el sellado de registros y otro alivio de registros posterior al caso por estado."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Mi arresto es un expediente público? ¿Puede verlo cualquiera?",
          "answer": "En la mayoría de los estados, los registros de arresto son técnicamente públicos, pero lo que realmente aparece en una verificación de antecedentes varía significativamente. Muchas empresas de verificación de antecedentes no reportan arrestos que son más antiguos de cierto período o que no llevaron a una condena. Además, muchos estados tienen leyes que restringen a los empleadores de preguntar sobre o considerar arrestos que no resultaron en condena. Verifique las leyes específicas de su estado — una organización de asistencia legal puede ayudarle a entender qué aplica a usted."
        },
        "q2": {
          "question": "¿Puedo eliminar o sellar mi expediente?",
          "answer": "Posiblemente — y vale la pena averiguarlo. La elegibilidad depende del cargo, el resultado de su caso, cuánto tiempo ha pasado y las leyes de su estado. Muchos estados permiten la eliminación de cargos desestimados, primeras ofensas o casos resueltos a través de programas de diversión. Muchas organizaciones de asistencia legal ofrecen clínicas gratuitas de eliminación de registros. Pregúntele a su abogado sobre sus opciones con anticipación — algunos pasos deben tomarse en el momento correcto de su caso."
        },
        "q3": {
          "question": "¿Qué digo cuando alguien me pregunta sobre mi caso?",
          "answer": "En conversaciones personales puede elegir qué compartir. Una solicitud puede preguntar por ciertos registros. La obligación depende del puesto, la jurisdicción, la pregunta y cualquier orden de sellado. Si tiene dudas, consulte a un abogado."
        },
        "q4": {
          "question": "¿Puedo hacer que eliminen mi foto de arresto de internet?",
          "answer": "Puede pedir al editor que retire la página o foto original. Si ya cambió, una solicitud separada al buscador puede actualizar un resultado obsoleto. Retirar un resultado de búsqueda deja intactos el original y los registros oficiales."
        }
      },
      "tips": {
        "tip1": "Usted no es sus cargos — los cargos son alegaciones, y muchas personas atraviesan este período con sus relaciones y carreras completamente intactas",
        "tip2": "Sea muy selectivo/a sobre a quién confía durante su caso — la información compartida casualmente puede propagarse de maneras que no anticipa",
        "tip3": "Su abogado debe asesorarle sobre qué, si algo, decir públicamente sobre su caso — siga su orientación de cerca",
        "tip4": "Comience a recopilar documentación positiva ahora: evaluaciones de desempeño, cartas de referencia, registros de voluntariado, participación comunitaria",
        "tip5": "Después de que su caso se resuelva, explore las opciones de eliminación de registros — la eliminación o el sellado puede marcar una diferencia real en el acceso a vivienda y empleo en el futuro"
      },
      "cleanSlate": {
        "sectionTitle": "Eliminación Automática de Antecedentes",
        "sectionSubtitle": "En más de 20 estados, algunos antecedentes se borran automáticamente sin que usted presente nada.",
        "gapLabel": "La brecha de la segunda oportunidad",
        "gapBody": "La investigación muestra que menos del 10% de las personas elegibles para sellar sus antecedentes lo hacen a través de sistemas basados en peticiones. El papeleo es confuso, la ayuda legal es difícil de encontrar y muchas personas no saben que califican. La eliminación automática cierra esta brecha haciendo que el gobierno inicie el proceso.",
        "autoLabel": "Cómo funciona la eliminación automática",
        "autoBody": "Algunos estados tramitan automáticamente los expedientes que cumplen los requisitos. La cobertura depende del expediente y de la ley. Consulte al tribunal o al organismo estatal de registros para confirmar el resultado.",
        "petitionLabel": "Sistemas basados en peticiones (mayoría de estados)",
        "petitionBody": "Una petición solicita al tribunal una medida de alivio. Algunos estados ofrecen tanto trámites por petición como automáticos. Una organización de asistencia legal puede ayudarle a identificar los requisitos.",
        "statesTitle": "Estados con programas activos de eliminación automática (hasta 2026)",
        "statesList": [
          "California",
          "Illinois",
          "Nueva York",
          "Pensilvania",
          "Michigan",
          "Connecticut",
          "Delaware",
          "Nueva Jersey"
        ],
        "statesNote": "Otros estados están implementando legislación de Pizarra Limpia. Consulte el rastreador de la Iniciativa de Pizarra Limpia a continuación para conocer el estado actual.",
        "checkTitle": "Cómo verificar si su registro ha sido eliminado",
        "checkSteps": [
          "Realice una verificación de antecedentes sobre usted mismo a través de un servicio de informes al consumidor para ver lo que ven los empleadores",
          "Contacte al secretario del tribunal de su condado y solicite una copia de su historial criminal",
          "En California, use la herramienta Clear My Record de Code for America directamente"
        ],
        "screenerLabel": "Verifique su elegibilidad",
        "screenerDesc": "Explore su expediente y las preguntas que debe verificar con una fuente estatal.",
        "screenerCta": "Abrir Evaluador de Elegibilidad",
        "cfaLabel": "Code for America: Clear My Record",
        "cfaDesc": "La plataforma líder para la eliminación automática de antecedentes. Incluye herramientas para California y orientación para otros estados.",
        "cleanSlateLabel": "Iniciativa de Pizarra Limpia",
        "cleanSlateDesc": "Rastreador estado por estado de la legislación de Pizarra Limpia y el estado de los programas de eliminación automática.",
        "lawHelpLabel": "LawHelp.org",
        "lawHelpDesc": "Encuentre organizaciones de ayuda legal gratuita que ofrecen asistencia con la eliminación de antecedentes por estado."
      },
      "fcraRights": {
        "sectionTitle": "Sus Derechos Cuando Se Realiza una Verificación de Antecedentes",
        "sectionSubtitle": "La ley federal le otorga derechos específicos antes de que un empleador pueda usar una verificación de antecedentes en su contra. La mayoría de las personas nunca son informadas de que estos derechos existen.",
        "adverseActionTitle": "Los empleadores deben notificarle antes de actuar",
        "adverseActionBody": "Antes de una decisión adversa basada en un informe externo, el procedimiento habitual de la FCRA exige que el empleador entregue una copia y un resumen escrito de sus derechos, con oportunidad de responder antes de la decisión final. El plazo de la agencia no fija una espera específica para el empleador.",
        "disputeTitle": "Puede disputar información inexacta",
        "disputeBody": "Si disputa un error, la agencia que elaboró el informe generalmente tiene 30 días para volver a investigar. Puede disponer de hasta 15 días adicionales si usted aporta información pertinente durante ese plazo. Es el plazo de la agencia. El proceso previo a una decisión adversa del empleador es distinto.",
        "lookbackTitle": "La regla de los 7 años",
        "lookbackBody": "La ley federal no fija un límite de siete años para informar condenas penales. Para arrestos sin condena y muchos otros datos adversos, generalmente rige un límite de siete años, con excepciones. Si se prevé un salario anual de al menos $75,000, normalmente no se aplican esos límites federales. La ley estatal puede ser más restrictiva. Véase 15 U.S.C. § 1681c(a)–(b).",
        "rapSheetNote": "¿No sabe qué aparece en su historial? Puede solicitar su Resumen de Historia de Identidad del FBI de forma gratuita en IdentityHistory.fbi.gov. Muchos estados también le permiten solicitar su historial penal estatal a través de la policía estatal o el administrador de tribunales.",
        "whatToDoTitle": "Si se usa una verificación de antecedentes en su contra",
        "whatToDoSteps": [
          "Solicite al empleador el aviso previo a la acción adversa y una copia del informe",
          "Revise el informe cuidadosamente en busca de errores — nombres incorrectos, cargos desestimados que aún aparecen como condenas, registros de otra persona",
          "Si encuentra errores, presente una disputa por escrito directamente a la empresa de verificación de antecedentes indicada en el informe",
          "Conserve la disputa y la respuesta escrita de la agencia.",
          "Si el empleador ya tomó una decisión final sin darle el aviso, eso puede ser una violación que puede reportar a la CFPB o perseguir a través de un abogado de protección al consumidor"
        ],
        "cfpbLabel": "CFPB: Verificaciones de Antecedentes y Sus Derechos",
        "cfpbDesc": "La Oficina de Protección Financiera del Consumidor explica sus derechos bajo la Ley de Informes de Crédito Justos y cómo presentar una queja.",
        "eeocLabel": "EEOC: Antecedentes Penales en la Contratación",
        "eeocDesc": "Guía federal sobre cuándo y cómo los empleadores pueden considerar antecedentes penales en las decisiones de contratación. Los empleadores no pueden usar una política general de excluir a todos los solicitantes con antecedentes.",
        "nelp2Label": "NELP: Leyes de Contratación Justa",
        "nelp2Desc": "Guía estado por estado sobre leyes ban-the-box y protecciones de contratación justa del Proyecto Nacional de Derecho Laboral."
      },
      "rapSheet": {
        "sectionTitle": "Revise su Historial Penal en Busca de Errores",
        "sectionSubtitle": "Investigaciones han encontrado que más de 6 de cada 10 historiales penales estatales oficiales contienen al menos un error significativo. Estos errores pueden inflar los montos de fianza, afectar las ofertas de acuerdos y causar negaciones injustas de vivienda y empleo. Puede solicitar sus registros y revisarlos sistemáticamente.",
        "step1Title": "Paso 1: Solicite sus registros",
        "step1Intro": "Necesita dos registros: su historial federal del FBI y su historial penal estatal.",
        "fbiTitle": "Resumen de Historia de Identidad del FBI (registro federal)",
        "fbiBody": "Solicítelo en línea en IdentityHistory.fbi.gov. La solicitud es gratuita. Recibirá una copia de cada arresto y disposición federal en los registros del FBI para sus huellas dactilares. El procesamiento típicamente toma algunas semanas.",
        "stateTitle": "Historial penal estatal",
        "stateBody": "Contacte la división de registros de la policía estatal o el administrador de tribunales en el estado donde ha sido arrestado o condenado. Las tarifas típicamente oscilan entre $10 y $30. Busque el nombre de su estado más 'solicitud de historial penal' para encontrar la agencia correcta.",
        "step2Title": "Paso 2: Verifique los tres errores más comunes",
        "step2Intro": "Para cada entrada en su registro, busque estos problemas específicos.",
        "error1Title": "Disposiciones faltantes",
        "error1Body": "Una disposición es el resultado de un caso: condenado, desestimado, derivado, absuelto o no presentado. La investigación muestra que menos de la mitad de todos los registros de arresto contienen una disposición registrada. Sin una, el arresto parece sin resolver incluso si los cargos fueron descartados o usted fue encontrado no culpable. Busque cada entrada de arresto que no tenga un resultado correspondiente.",
        "error1Fix": "Contacte el tribunal donde se escuchó el caso y solicite una copia certificada de la disposición. Envíela al repositorio estatal relevante o al FBI como corrección.",
        "error2Title": "Registros impropios sin sellar o sin borrar",
        "error2Body": "Si un caso fue sellado o eliminado, no debería aparecer en su historial penal. Si lo hace, eso es un error. Compare cada entrada en su registro con cualquier orden de sellado o eliminación que haya recibido.",
        "error2Fix": "Contacte el tribunal y el repositorio penal estatal con una copia de la orden de sellado o eliminación y solicite que la entrada sea eliminada o corregida.",
        "error3Title": "Vacaturas de órdenes de arresto no registradas",
        "error3Body": "Una orden de arresto que fue revocada o cancelada por un tribunal puede aún aparecer como pendiente en los registros de historial penal. Una orden de arresto pendiente puede resultar en detención, negación de vivienda o re-arresto por una orden que legalmente ya no existe.",
        "error3Fix": "Si tiene una orden judicial cancelando una orden de arresto, contacte el tribunal emisor y el repositorio penal estatal. Están obligados a actualizar el registro.",
        "step3Title": "Paso 3: Envíe correcciones",
        "step3Intro": "Cada agencia tiene su propio proceso de corrección.",
        "fbiFix": "Las correcciones del FBI se realizan a través del mismo portal IdentityHistory.fbi.gov. Necesitará documentación que respalde la corrección.",
        "stateFix": "Las correcciones estatales se realizan a través del repositorio de historial penal estatal, típicamente la división de registros de la policía estatal. Contáctelos directamente con documentación.",
        "fcraNote": "Si el error aparece en una verificación de antecedentes realizada por un empleador o arrendador, el proceso de disputa de la FCRA cubierto en la sección anterior también aplica.",
        "timingTitle": "Cuándo esto importa más",
        "timingBody": "Corregir errores antes de una audiencia de fianza, negociación de acuerdo, solicitud de vivienda o solicitud de empleo tiene el mayor impacto práctico. Los errores encontrados después de una decisión adversa aún son corregibles pero requieren más pasos.",
        "fbiLinkLabel": "Solicitud de Resumen de Historia de Identidad del FBI",
        "fbiLinkDesc": "Solicite su historial penal federal directamente del FBI. Gratuito."
      },
      "certificatesOfRelief": {
        "sectionTitle": "Certificados de Alivio",
        "sectionSubtitle": "Aproximadamente 20 estados permiten a personas con antecedentes solicitar un certificado que elimina barreras legales específicas para el empleo, licencias o vivienda. Estas herramientas rara vez se usan porque pocas personas saben que existen.",
        "whatTitle": "Qué hace un certificado",
        "whatBody": "Un certificado de alivio es un documento oficial del gobierno que elimina discapacidades legales específicas causadas por una condena. No borra el historial, pero puede levantar legalmente barreras que de otro modo impedirían a alguien obtener un trabajo, una licencia profesional o vivienda. En algunos estados también proporciona a los empleadores y propietarios protección legal por contratar o alquilar al titular.",
        "vsExpungementTitle": "Cómo difiere de la eliminación de antecedentes",
        "vsExpungementBody": "La eliminación borra el historial. Un certificado deja el historial pero elimina consecuencias específicas. Los certificados suelen estar disponibles para personas que no son elegibles para la eliminación, incluidas personas con condenas más graves, personas que aún no han esperado el período requerido, o personas que necesitan alivio más rápido de lo que permite la eliminación.",
        "statesTitle": "Estados con programas de certificados activos",
        "statesList": [

          "El certificado de empleo de Ohio suele requerir seis meses para delitos menores o un año para delitos graves desde la liberación final y el fin de la supervisión, o desde el fin de las sanciones si no hubo encarcelamiento. Puede haber excepciones para presentar antes. Existe otro certificado para vivienda.",

          "En California, el certificado de rehabilitación genera automáticamente una solicitud de indulto. El gobernador decide si lo concede.",

        ],
        "statesNote": "Los nombres, las restricciones y la disponibilidad varían. Consulte la fuente estatal vigente para el obstáculo y el registro específicos.",
        "howTitle": "Cómo saber si califica",
        "howSteps": [
          "Consulte el inventario estatal del CCRC para ver si su estado tiene un programa de certificados y qué delitos califican",
          "Contacte al Departamento de Correcciones, la junta de libertad condicional o el tribunal donde fue sentenciado — ellos administran la mayoría de los programas",
          "Las organizaciones de ayuda legal pueden ayudarle a solicitar en la mayoría de los estados sin costo",
          "Algunos estados le permiten solicitar mientras aún está en probatoria o libertad condicional"
        ],
        "ccrcLabel": "Centro de Recursos de Consecuencias Colaterales",
        "ccrcDesc": "El recurso nacional autorizado sobre certificados de alivio y todas las demás consecuencias colaterales. Incluye un inventario estado por estado de los programas disponibles.",
        "cleanSlateLink": "Iniciativa de Pizarra Limpia: Rastreador Estatal",
        "cleanSlateLinkDesc": "Rastrea la legislación de Pizarra Limpia y programas de alivio relacionados por estado."
      }
    },
    "reentry": {
      "overview": "Esta guía es para personas que se acercan a su liberación o que recientemente completaron una sentencia. Cubre lo que más importa primero: obtener una identificación oficial, eliminar o sellar su expediente si califica, encontrar vivienda, encontrar trabajo y conocer sus derechos de voto. Empiece con la identificación — todo lo demás depende de ese paso.",
      "actions": {
        "getId": {
          "title": "Obtenga una identificación oficial primero",
          "description": "Se requiere una identificación con fotografía emitida por el gobierno para solicitudes de vivienda, trámites de empleo, inscripción en beneficios y cuentas bancarias. Comience con su acta de nacimiento, luego su tarjeta de Seguro Social, luego una identificación estatal con fotografía. Todo lo demás depende de este paso.",
          "timeframe": "Antes que nada"
        },
        "call211": {
          "title": "Llame o envíe un mensaje de texto al 211",
          "description": "Marque el 211 (o envíe su código postal por mensaje de texto al 898-211) para encontrar programas locales de reinserción, vivienda de transición, capacitación laboral y ayuda de emergencia cerca de usted. Gratuito y disponible las 24 horas en la mayor parte de EE. UU.",
          "timeframe": "Día 1"
        },
        "recordClearing": {
          "title": "Verifique si puede eliminar su expediente",
          "description": "Un expediente eliminado o sellado puede abrir puertas que de otro modo permanecen cerradas — especialmente para solicitudes de vivienda y verificaciones de antecedentes. Varios estados ahora eliminan automáticamente los expedientes elegibles, y nuestro evaluador gratuito puede decirle qué está disponible probablemente en el suyo en un par de minutos.",
          "timeframe": "Las primeras semanas"
        },
        "checkVoting": {
          "title": "Verifique si sus derechos de voto han sido restaurados",
          "description": "Muchas personas no saben que sus derechos se restauraron automáticamente al ser liberadas. La elegibilidad varía según el estado — en la mayoría de los estados, los derechos se restauran al salir de prisión. Verifique su estatus antes de la próxima elección.",
          "timeframe": "Antes de su próxima elección"
        }
      },
      "resources": {
        "211": {
          "description": "Marque el 211 o visite 211.org para encontrar programas locales de reinserción, vivienda de transición, asistencia alimentaria y capacitación laboral. Gratuito, disponible las 24 horas, en la mayor parte de EE. UU."
        },
        "clearMyRecord": {
          "description": "Ayuda gratuita y guiada para eliminar expedientes penales elegibles en los estados participantes. No se requiere abogado — la herramienta verifica su elegibilidad y puede ayudar a presentar el papeleo."
        },
        "careerOneStop": {
          "description": "Búsqueda de empleo, capacitación en habilidades y recursos de carrera, incluyendo una sección dedicada a la reinserción. Use el localizador para encontrar un Centro de Empleo Americano en persona cerca de usted."
        },
        "ssa": {
          "description": "Reemplace una tarjeta de Seguro Social perdida en línea o en persona. La necesitará antes de obtener una identificación estatal. Llame o visite cualquier oficina del Seguro Social."
        },
        "hud": {
          "description": "Orientación federal sobre los derechos de los inquilinos para personas con antecedentes penales en viviendas con asistencia federal. Las prohibiciones generales basadas en registros de arresto no están permitidas bajo la política de HUD."
        },
        "ncsl": {
          "description": "Tabla estado por estado de las leyes de restauración de derechos de voto, mantenida por la Conferencia Nacional de Legislaturas Estatales (NCSL). (Fuente: NCSL, actualizado anualmente.)"
        },
        "voteGov": {
          "description": "Información oficial de votación del gobierno de EE. UU. Verifique los requisitos de inscripción de su estado y regístrese en línea donde esté disponible."
        }
      },
      "faq": {
        "q1": {
          "question": "¿Necesito una identificación para conseguir vivienda o trabajo?",
          "answer": "Sí, en casi todos los casos. Se requiere una identificación con fotografía emitida por el gobierno para solicitudes de vivienda, formularios I-9 de empleo, cuentas bancarias y la mayoría de los beneficios públicos. Obtener su identificación es el primer paso — todo lo demás sigue a partir de ahí."
        },
        "qRecord": {
          "question": "¿De verdad ayuda eliminar mi expediente?",
          "answer": "A menudo, sí. La mayoría de los arrendadores y empleadores que realizan verificaciones de antecedentes no verán un expediente que ha sido eliminado o sellado. No borra cada rastro en todas partes — algunos sistemas gubernamentales y de las fuerzas del orden mantienen acceso — pero para las verificaciones de antecedentes privadas que se solicitan con más frecuencia en solicitudes de vivienda y empleo, elimina un obstáculo importante. Algunos estados ahora hacen esto automáticamente. El evaluador de elegibilidad puede decirle qué está probablemente disponible donde vive."
        },
        "q2": {
          "question": "¿Puede un arrendador negarse a alquilarme por mi antecedente penal?",
          "answer": "Para viviendas con asistencia federal, las prohibiciones generales basadas en registros de arresto no están permitidas bajo las directrices de HUD. Para arrendadores privados, depende de su estado y ciudad — muchos tienen leyes de vivienda de 'oportunidad justa' que limitan cuándo y cómo se pueden usar los antecedentes. Llame al 211 para encontrar programas de vivienda que trabajen con personas con antecedentes."
        },
        "q3": {
          "question": "¿Puede un empleador rechazarme por mi antecedente?",
          "answer": "Los empleadores pueden considerar el historial penal, pero la orientación de la EEOC dice que el antecedente debe ser relevante para el trabajo específico. Más de 35 estados y 150+ ciudades tienen leyes de 'Ban the Box' (eliminar la casilla de antecedentes) que retrasan las preguntas sobre el historial penal hasta más adelante en el proceso de contratación. Consulte el rastreador de NELP para conocer las reglas de su estado. (Fuente: National Employment Law Project, 2024.)"
        },
        "q4": {
          "question": "¿Cuándo regresan mis derechos de voto?",
          "answer": "Depende de su estado. La mayoría de los estados restauran los derechos de voto automáticamente cuando es liberado de prisión. Algunos requieren completar primero la libertad condicional o supervisada. Unos pocos requieren una solicitud por separado. Consulte la tabla estado por estado de NCSL o vote.gov para conocer su estado específico."
        }
      },
      "topics": {
        "sectionTitle": "Por dónde empezar, por tema",
        "footnote": "Los recursos varían según el estado y el condado. Los enlaces anteriores son puntos de partida nacionales. Llame al 211 para programas específicos de su ubicación.",
        "id": {
          "title": "Obtenga Su Identificación Primero",
          "intro": "Se requiere una identificación con fotografía para vivienda, trabajos y beneficios. Haga esto antes que nada.",
          "step1Label": "1. Acta de nacimiento",
          "step1Text": "— solicítela a través de su estado o",
          "step2Label": "2. Tarjeta de Seguro Social",
          "step2Text": "— gratis en",
          "step2AfterText": "o llame al 1-800-772-1213",
          "step3Label": "3. Identificación estatal",
          "step3Text": "— lleve ambos documentos al DMV. Llame al 211 para preguntar sobre exenciones de tarifas."
        },
        "recordClearing": {
          "title": "Elimine Su Expediente",
          "intro": "Muchos estados ahora eliminan ciertos expedientes automáticamente, a veces sin que usted tenga que presentar nada.",
          "item1Label": "Verifique su elegibilidad",
          "item1Text": "— unas pocas preguntas rápidas le dicen qué está probablemente disponible en su estado.",
          "item1LinkLabel": "Comenzar el evaluador de elegibilidad →",
          "item2Label": "Eliminación automática de \"Pizarra Limpia\"",
          "item2Text": "— varios estados ahora eliminan automáticamente los expedientes elegibles, sin una petición judicial.",
          "item2LinkLabel": "Ver qué estados →",
          "item3Label": "Ayuda gratuita para presentar una petición",
          "item3Text": "— si su estado le exige presentar una solicitud, estas organizaciones pueden ayudar sin costo.",
          "item3LinkLabel": "Iniciativa de Pizarra Limpia"
        },
        "housing": {
          "title": "Vivienda",
          "intro": "Sus derechos dependen del tipo de vivienda y de su estado.",
          "item1Label": "Vivienda con asistencia federal",
          "item1Text": "— las prohibiciones generales basadas en registros de arresto no están permitidas.",
          "item1LinkLabel": "Orientación de HUD →",
          "item2Label": "Encuentre programas",
          "item2Text": "— llame o envíe un mensaje de texto al 211 para vivienda de transición y programas de reinserción cerca de usted.",
          "item3Label": "Protecciones locales",
          "item3Text": "— muchas ciudades tienen leyes de vivienda de \"oportunidad justa\". Consulte a una oficina local de ayuda legal."
        },
        "employment": {
          "title": "Empleo",
          "intro": "La ley federal limita cómo los empleadores pueden usar su historial penal.",
          "item1Label": "Derechos de la EEOC",
          "item1Text": "— los empleadores deben demostrar que un antecedente es relevante para el trabajo. Los rechazos generales suelen ser ilegales.",
          "item1LinkLabel": "Orientación de la EEOC →",
          "item2Label": "Ban the Box",
          "item2Text": "— más de 35 estados retrasan las preguntas sobre el historial penal hasta después de una oferta de trabajo.",
          "item2LinkLabel": "Verifique su estado →",
          "item3Label": "Búsqueda de empleo",
          "item3Text": "—",
          "item3AfterText": "(Departamento de Trabajo) tiene una sección de reinserción y centros de empleo locales."
        },
        "voting": {
          "title": "Derechos de Voto",
          "intro": "La mayoría de los estados restauran los derechos de voto automáticamente cuando sale de prisión.",
          "item1Label": "Verifique su estado",
          "item1Text": "— algunos requieren terminar la libertad condicional; Maine y Vermont nunca suspenden los derechos.",
          "item1LinkLabel": "Tabla estado por estado →",
          "item2Label": "Regístrese",
          "item2Text": "—",
          "item2AfterText": "es el portal oficial de registro de EE. UU. Muchos estados permiten el registro en línea.",
          "item3Label": "¿Necesita ayuda?",
          "item3Text": "— la oficina electoral de su estado o una organización local de ayuda legal puede confirmar su elegibilidad."
        }
      }
    }
  },
  "mockQA": {
    "sectionTitle": "Preguntas y Respuestas de Práctica",
    "sectionSubtitle": "Preguntas comunes que podría escuchar durante los procedimientos judiciales",
    "personalizedTitle": "Preguntas de Práctica para Su Caso",
    "showResponse": "Mostrar Respuesta",
    "hideResponse": "Ocultar Respuesta",
    "practiceNote": "Practique decir estas respuestas en voz alta para sentirse más preparado para su audiencia en la corte.",
    "arraignment": {
      "plea": {
        "question": "¿Cómo se declara respecto a los cargos en su contra?",
        "response": "[Lo que le aconseje su abogado: Culpable, No Culpable o Nolo Contendere]",
        "explanation": "La declaración que introduzca en la lectura de cargos tiene efectos legales permanentes. Esta decisión debe tomarse con su abogado antes de comparecer ante el tribunal."
      },
      "understand": {
        "question": "¿Entiende los cargos en su contra?",
        "response": "Sí, Su Señoría, entiendo los cargos.",
        "explanation": "Si no entiende completamente, está bien decir 'Me gustaría que mi abogado me los explique.' Nunca diga sí si realmente no entiende."
      },
      "attorney": {
        "question": "¿Tiene abogado o necesita que se le asigne uno?",
        "response": "Me gustaría solicitar un defensor público, Su Señoría.",
        "explanation": "Si no puede pagar un abogado, tiene derecho a que le asignen uno. Sea honesto sobre su situación financiera."
      },
      "waiveTime": {
        "question": "¿Renuncia a su derecho a un juicio rápido?",
        "response": "Me gustaría discutir esto con mi abogado antes de responder.",
        "explanation": "Nunca renuncie al tiempo sin consultar a su abogado. Esto afecta fechas límite importantes en su caso."
      }
    },
    "bail": {
      "residence": {
        "question": "¿Cuál es su dirección actual y cuánto tiempo ha vivido allí?",
        "response": "Vivo en [dirección] y he vivido allí por [período de tiempo].",
        "explanation": "Una vivienda estable demuestra que tiene vínculos con la comunidad y es menos probable que huya."
      },
      "employment": {
        "question": "¿Está empleado actualmente? ¿Dónde trabaja?",
        "response": "Sí, trabajo en [empleador] como [puesto].",
        "explanation": "El empleo demuestra vínculos comunitarios y responsabilidad. Mencione cuánto tiempo ha trabajado allí."
      },
      "ties": {
        "question": "¿Tiene familia en el área?",
        "response": "Sí, tengo [familiares] que viven cerca.",
        "explanation": "Las conexiones familiares demuestran que tiene razones para quedarse en el área y presentarse a las fechas de corte."
      }
    },
    "pretrial": {
      "progress": {
        "question": "¿Ha estado reuniéndose con su abogado para preparar su caso?",
        "response": "Sí, Su Señoría, he estado en contacto regular con mi abogado.",
        "explanation": "Esto demuestra que está tomando su caso en serio y participando activamente en su defensa."
      },
      "conditions": {
        "question": "¿Ha cumplido con todas las condiciones de su libertad?",
        "response": "Sí, Su Señoría, he seguido todas las condiciones.",
        "explanation": "Si ha tenido alguna dificultad, informe a su abogado antes de la audiencia para que pueda abordarlo apropiadamente."
      }
    },
    "plea": {
      "voluntary": {
        "question": "¿Su declaración se hace libre y voluntariamente?",
        "response": "Sí, Su Señoría.",
        "explanation": "Solo responda sí si esta es verdaderamente su decisión y nadie lo está forzando. Si tiene dudas, dígaselo al juez."
      },
      "discussed": {
        "question": "¿Ha discutido completamente esta declaración con su abogado?",
        "response": "Sí, Su Señoría, he discutido todos los aspectos de esta declaración con mi abogado.",
        "explanation": "Debería haber tenido tiempo para hacer preguntas y entender todas las consecuencias antes de declararse."
      },
      "consequences": {
        "question": "¿Entiende las consecuencias de esta declaración, incluyendo el posible tiempo en prisión?",
        "response": "Sí, Su Señoría, entiendo las posibles consecuencias.",
        "explanation": "Asegúrese de entender verdaderamente las penas máximas, consecuencias colaterales y efectos migratorios si aplican."
      }
    },
    "sentencing": {
      "statement": {
        "question": "¿Hay algo que le gustaría decir al tribunal antes de que imponga la sentencia?",
        "response": "Sí, Su Señoría. [Exprese arrepentimiento genuino, tome responsabilidad, mencione pasos positivos tomados]",
        "explanation": "Esta es su alocución. Sea sincero, tome responsabilidad y mencione cualquier esfuerzo de rehabilitación que haya hecho."
      },
      "understand": {
        "question": "¿Entiende la sentencia que acabo de imponer?",
        "response": "Sí, Su Señoría, entiendo.",
        "explanation": "Si algo no está claro sobre su sentencia, condiciones o requisitos de reporte, pida aclaración."
      }
    },
    "trial": {
      "testify": {
        "question": "¿Desea testificar en su propia defensa?",
        "response": "Me gustaría discutir esto más con mi abogado antes de decidir.",
        "explanation": "Esta es una decisión importante. Tiene derecho a no testificar, y el jurado no puede usar su silencio en su contra."
      },
      "juryWaiver": {
        "question": "¿Renuncia a su derecho a un juicio con jurado?",
        "response": "Me gustaría mantener mi derecho a un juicio con jurado, Su Señoría.",
        "explanation": "Solo renuncie a un juicio con jurado después de discutirlo cuidadosamente con su abogado sobre si un juicio de banco podría ser mejor para su caso específico."
      }
    }
  },
  "legalGuidance": {
    "qaFlow": {
      "title": "Entienda su Hoja de Ruta del Caso",
      "cancel": "Cancelar",
      "stepProgress": "Paso {{current}} de {{total}}: {{title}}",
      "privacyNotice": "Se usa una cookie de sesión por seguridad. Los datos del caso se guardan en la memoria del servidor y generalmente se eliminan en 6 horas.",
      "steps": {
        "consent": "Privacidad y Consentimiento",
        "jurisdiction": "Su Estado",
        "caseDetails": "Su Caso",
        "status": "Estado Actual",
        "additionalDetails": "Detalles Adicionales (Opcional)",
        "civilEmergencies": "Situaciones Activas"
      },
      "consent": {
        "title": "¿Cómo prefiere recibir su orientación?",
        "bullet1Head": "Información legal, no asesoramiento legal.",
        "bullet1Body": "Explicamos sus derechos y qué esperar — no le decimos qué hacer. Para asesoramiento sobre su caso, un abogado (por ejemplo, un defensor público o un abogado de ayuda legal) es su mejor recurso.",
        "bullet2Head": "Diseñado para proteger su privacidad.",
        "bullet2Body": "Sus respuestas se mantienen temporalmente en la memoria del servidor, no en una base de datos permanente de casos. Los datos generalmente se eliminan en 6 horas o cuando se reinicia el servicio.",
        "cardATitle": "Orientación adaptada con IA",
        "cardARecommended": "Recomendado",
        "cardABody": "Analiza sus cargos específicos, estado y etapa del caso para crear una hoja de ruta a su medida.",
        "cardATime": "Tarda entre 30 y 60 segundos.",
        "cardADisclosure": "Sus respuestas son procesadas por el servicio de IA de Anthropic y generalmente se eliminan en un plazo de 30 días, con excepciones por seguridad o requisitos legales. No se establece ninguna relación abogado-cliente.",
        "cardAButton": "Continuar con orientación mediante IA →",
        "cardBTitle": "Orientación Inmediata",
        "cardBBody": "Orientación preparada para su estado y tipo de cargo, basada en nuestra base de datos de investigación legal. Sin IA.",
        "cardBTime": "Resultados instantáneos.",
        "cardBButton": "Obtener orientación inmediata →",
        "validationLink": "Conozca cómo verificamos las respuestas de IA →",
        "escapeHatchTitle": "¿No está listo para responder preguntas?",
        "escapeHatchLink": "Ir directamente a la guía de las primeras 24 horas",
        "badgeAI": "Orientación generada por IA",
        "badgeRules": "Orientación basada en reglas"
      },
      "jurisdiction": {
        "title": "¿En qué estado se encuentra su caso?",
        "label": "Su Estado",
        "placeholder": "Seleccione su estado...",
        "states": {
          "AL": "Alabama",
          "AK": "Alaska",
          "AZ": "Arizona",
          "AR": "Arkansas",
          "CA": "California",
          "CO": "Colorado",
          "CT": "Connecticut",
          "DE": "Delaware",
          "FL": "Florida",
          "GA": "Georgia",
          "HI": "Hawái",
          "ID": "Idaho",
          "IL": "Illinois",
          "IN": "Indiana",
          "IA": "Iowa",
          "KS": "Kansas",
          "KY": "Kentucky",
          "LA": "Luisiana",
          "ME": "Maine",
          "MD": "Maryland",
          "MA": "Massachusetts",
          "MI": "Michigan",
          "MN": "Minnesota",
          "MS": "Mississippi",
          "MO": "Misuri",
          "MT": "Montana",
          "NE": "Nebraska",
          "NV": "Nevada",
          "NH": "Nuevo Hampshire",
          "NJ": "Nueva Jersey",
          "NM": "Nuevo México",
          "NY": "Nueva York",
          "NC": "Carolina del Norte",
          "ND": "Dakota del Norte",
          "OH": "Ohio",
          "OK": "Oklahoma",
          "OR": "Oregón",
          "PA": "Pensilvania",
          "RI": "Rhode Island",
          "SC": "Carolina del Sur",
          "SD": "Dakota del Sur",
          "TN": "Tennessee",
          "TX": "Texas",
          "UT": "Utah",
          "VT": "Vermont",
          "VA": "Virginia",
          "WA": "Washington",
          "WV": "Virginia Occidental",
          "WI": "Wisconsin",
          "WY": "Wyoming",
          "DC": "Distrito de Columbia",
          "federal": "Federal"
        },
        "back": "Volver",
        "continue": "Continuar"
      },
      "caseDetails": {
        "title": "¿Qué cargos enfrenta?",
        "selectedCharges": "Cargos Seleccionados:",
        "ohioCoverageNotice": "La lista de cargos de Ohio todavía se está completando. Es posible que falten muchos delitos. Si su cargo no aparece en la lista, no seleccione otro delito como sustituto.",
        "floridaCoverageNotice": "La lista de cargos de Florida todavía se está completando. Es posible que falten muchos delitos. Si su cargo no aparece en la lista, no seleccione otro delito como sustituto.",
        "legacyChargeNotice": "Una selección de cargo guardada está desactualizada o es demasiado amplia para identificar el delito actual. Elija el cargo exacto de la lista siguiente; hasta entonces, la orientación será general y no específica del cargo.",
        "reselectionTitle": "Elija el cargo exacto",
        "reselectionChoose": "Elegir",
        "filterLabel": "Filtrar por Categoría (Opcional)",
        "filterPlaceholder": "Todas las categorías",
        "allCategories": "Todas las categorías",
        "searchLabel": "Buscar cargos",
        "searchPlaceholder": "Escriba para buscar (por ejemplo, evasión de tarifa, DUI, robo...)",
        "coverageNotice": "La cobertura de cargos es limitada y varía según el estado. Estamos revisando las fuentes y ampliando la disponibilidad. Algunos cargos pueden no estar disponibles temporalmente mientras se actualizan las verificaciones de las fuentes. Que un cargo no aparezca no significa que sea inválido o haya sido desestimado.",
        "catalogLoading": "Cargando los cargos disponibles…",
        "catalogLoadFailed": "No pudimos cargar la lista completa de cargos. Inténtelo de nuevo. No se muestra una lista parcial.",
        "catalogUnavailable": "La selección de cargos no está disponible temporalmente para este estado mientras se verifica la disponibilidad de fuentes vigentes. Cambiar la búsqueda no restablecerá la lista. Vuelva a consultar más tarde.",
        "catalogRetry": "Volver a comprobar",
        "noResults": "No se encontraron cargos. Intente con otro término de búsqueda o categoría.",
        "selectLabel": "Seleccione todos los cargos que apliquen a su caso:",
        "stateCharges": "Cargos Estatales",
        "federalCharges": "Cargos Federales",
        "showMore": "Mostrar {{count}} cargos más...",
        "hasAttorneyLabel": "Ya tengo un abogado o defensor público",
        "juryInstruction": "Instrucciones para el jurado",
        "juryInstructionTooltip": "Estas son las normas jurídicas exactas que un jurado debe seguir al decidir su caso. Explican lo que la fiscalía debe probar para cada cargo.",
        "juryInstructionAriaLabel": "¿Qué es una instrucción al jurado?",
        "back": "Volver",
        "continue": "Continuar"
      },
      "status": {
        "title": "Estado actual",
        "caseStageLabel": "¿En qué etapa está su caso?",
        "caseStageplaceholder": "Seleccione la etapa actual...",
        "stages": {
          "arrest": "Recién arrestado / Investigación",
          "arraignment": "Lectura de cargos programada o completada",
          "pretrial": "Procedimientos previos al juicio",
          "trial": "Juicio programado o en curso",
          "sentencing": "Fase de sentencia",
          "appeal": "Proceso de apelación",
          "unsure": "No estoy seguro"
        },
        "custodyLabel": "¿Está actualmente bajo custodia?",
        "custodyPlaceholder": "Seleccione su situación de custodia...",
        "custodyOptions": {
          "yes": "Sí, bajo custodia",
          "bail": "Liberado bajo fianza",
          "recognizance": "Liberado bajo palabra (sin fianza)",
          "no": "No, no estoy bajo custodia",
          "unsure": "No estoy seguro/a"
        },
        "back": "Volver",
        "submitButton": "Obtener Mi Orientación Legal",
        "continue": "Continuar"
      },
      "background": {
        "title": "Su situación",
        "description": "Estas preguntas son opcionales. Sus respuestas nos ayudan a identificar temas que pueden afectar la vivienda, los beneficios o las licencias profesionales.",
        "priorUnsure": "No estoy seguro/a o prefiero no decirlo",
        "preferNot": "Prefiero no decirlo",
        "supervisionQuestion": "¿Está actualmente en libertad condicional (probation o parole)?",
        "supervisionOptions": {
          "none": "No",
          "probation": "Sí, probation (libertad vigilada)",
          "parole": "Sí, parole (libertad bajo palabra)",
          "both": "Sí, ambas",
          "unsure": "No estoy seguro/a"
        },
        "citizenshipQuestion": "¿Cuál es su ciudadanía o situación migratoria?",
        "citizenshipOptions": {
          "citizen": "Ciudadano/a de EE. UU.",
          "non_citizen": "No soy ciudadano/a de EE. UU. (residencia permanente, visa, DACA, etc.)"
        },
        "childrenQuestion": "¿Tiene menores de edad a su cargo?",
        "licenseQuestion": "¿Tiene una licencia profesional?",
        "licenseExamples": "(enfermería, docencia, licencia de conducir comercial, contratista, etc.)",
        "housingQuestion": "¿Vive en una vivienda pública o subsidiada?",
        "priorLabel": "Condenas anteriores",
        "childrenLabel": "Menores a su cargo",
        "licenseLabel": "Licencia profesional",
        "housingLabel": "Vivienda pública o subsidiada",
        "supervisionLabel": "Libertad condicional",
        "citizenshipLabel": "Ciudadanía o situación migratoria",
        "priorQuestion": "¿Ha tenido condenas anteriores?",
        "priorYes": "Sí",
        "priorNo": "No",
        "schoolZoneQuestion": "¿Los documentos de acusación mencionan una escuela, terrenos escolares u otra acusación relacionada con drogas y basada en el lugar?",
        "schoolZoneDescription": "Esta pregunta es opcional. Seleccione sí solo si los documentos o su abogado identificaron este asunto; no lo suponga basándose únicamente en el nombre del cargo.",
        "selectOption": "Seleccione una opción",
        "schoolZoneOptions": {
          "yes": "Sí, se menciona",
          "no": "No, no se menciona",
          "unsure": "No estoy seguro/a o prefiero no decirlo"
        }
      },
      "additionalDetails": {
        "title": "Cuéntenos Más (Opcional)",
        "description": "Cuantos más detalles proporcione, mejor podrá la IA adaptar la orientación a su situación específica. Todos los campos son opcionales; omita cualquiera que no se sienta cómodo compartiendo.",
        "incidentLabel": "¿Qué pasó? Describa el incidente en sus propias palabras",
        "incidentPlaceholder": "Ejemplo: Iba manejando a casa del trabajo cuando la policía me detuvo. Dijeron que estaba zigzagueando, pero acababa de esquivar un bache...",
        "concernsLabel": "¿Qué es lo que más le preocupa?",
        "concernsSubtitle": "Seleccione todas las que apliquen. Esto nos ayuda a proporcionar recursos relevantes.",
        "concernsCategories": {
          "employment": {
            "label": "Impacto Laboral",
            "description": "Pérdida de trabajo, horario laboral, verificación de antecedentes"
          },
          "childcare": {
            "label": "Cuidado de Niños",
            "description": "Preocupaciones de custodia, intervención de los servicios de protección infantil"
          },
          "familyCare": {
            "label": "Cuidado de familiares",
            "description": "Cuidado de padres mayores o personas dependientes"
          },
          "housing": {
            "label": "Vivienda",
            "description": "Riesgo de desalojo, problemas de arrendamiento y estabilidad de la vivienda"
          },
          "finances": {
            "label": "Finanzas y Beneficios",
            "description": "Costos legales, multas, beneficios y recuperación financiera"
          },
          "transportation": {
            "label": "Transporte",
            "description": "Suspensión de licencia, llegar al trabajo o corte"
          },
          "mentalHealth": {
            "label": "Salud Mental y Tratamiento",
            "description": "Tratamiento por consumo de sustancias, asesoramiento de salud mental y apoyo para el estrés"
          },
          "personalHealth": {
            "label": "Salud Personal",
            "description": "Manejo de medicamentos y condiciones de salud durante su caso"
          },
          "immigration": {
            "label": "Estatus Migratorio",
            "description": "Visa, tarjeta verde y preocupaciones relacionadas con la deportación"
          },
          "reputation": {
            "label": "Reputación",
            "description": "Registros públicos, estigma social o profesional"
          },
          "courtLogistics": {
            "label": "Aspectos prácticos del tribunal",
            "description": "Cuándo y dónde comparecer y qué esperar"
          },
          "diversionPrograms": {
            "label": "Programas alternativos",
            "description": "Alternativas que pueden ayudar a evitar una condena o reducir los cargos"
          },
          "reentry": {
            "label": "Recursos de Reinserción",
            "description": "Recuperación de documentos de identidad, vivienda, empleo y derechos de voto después del encarcelamiento"
          }
        },
        "noConcernsSelected": "Puede omitir esto si ninguna opción se aplica a usted",
        "back": "Volver",
        "submit": "Obtener Mi Orientación Legal",
        "next": "Siguiente"
      },
      "caseStageWarning": {
        "title": "Sin etapa del caso seleccionada",
        "description": "No ha seleccionado una etapa del caso. La orientación usará la etapa de arresto de forma predeterminada, lo que puede no coincidir con su situación actual. ¿Desea volver y seleccionar su etapa, o continuar con la etapa de arresto?",
        "continueAnyway": "Continuar con la etapa de arresto",
        "goBack": "Volver y seleccionar"
      },
      "civilEmergencies": {
        "title": "¿Qué está pasando ahora mismo?",
        "subtitle": "Para cada área que mencionó, díganos si ya está ocurriendo algo. Esto nos ayuda a identificar lo que es más urgente.",
        "noConcerns": "Ya puede generar su orientación.",
        "back": "Volver",
        "generate": "Obtener Mi Orientación Legal",
        "housing": {
          "question": "En cuanto a su vivienda, ¿ha ocurrido algo?",
          "none": "Todavía no ha ocurrido nada",
          "active": "Recibí una carta, aviso o llamada de mi arrendador",
          "emergency": "Han comenzado procedimientos de desalojo o de terminación del contrato"
        },
        "employment": {
          "question": "En cuanto a su trabajo, ¿cuál es su situación actual?",
          "none": "Mi empleador no sabe del arresto",
          "active": "Mi empleador lo sabe, pero todavía no ha tomado ninguna medida",
          "emergency": "Me han suspendido, puesto en licencia o despedido"
        },
        "dependents": {
          "question": "En cuanto a sus hijos o personas dependientes, ¿cuál es su situación actual?",
          "none": "Están bien atendidos y no hay preocupaciones ahora mismo",
          "active": "No estoy seguro/a de quién los cuidará mientras me ocupo de esto",
          "emergency": "Los servicios de protección infantil han intervenido o se han comunicado"
        },
        "immigration": {
          "question": "En cuanto a inmigración, ¿ha ocurrido algo?",
          "none": "No hay procedimientos de inmigración activos",
          "active": "Tengo un caso de inmigración en curso o una preocupación pendiente relacionada con mi estatus migratorio",
          "emergency": "Recibí un aviso de inmigración, una orden de retención o un contacto de ICE"
        }
      },
      "privilegeWarning": {
        "title": "No necesita contar lo que ocurrió",
        "criminalWarning": "Nada de lo que escriba aquí es privado ni confidencial. No está protegido por el secreto profesional entre abogado y cliente.",
        "notPrivate": "Esta herramienta no necesita saber lo que ocurrió para ayudarle. Podemos explicarle sus derechos, qué sigue, a quién llamar y qué esperar sin que comparta ningún detalle de su caso.",
        "recommendation": "Para la mayoría de las personas, la opción más segura es omitir este campo. La orientación que reciba seguirá adaptada a sus cargos, la etapa de su caso y su estado.",
        "governmentWarning": "Si comparte detalles, sus mensajes serán procesados por la IA de Anthropic y generalmente se eliminan en un plazo de 30 días, con excepciones por seguridad o requisitos legales. Si un tribunal o una agencia gubernamental los solicita, pueden divulgarse.",
        "continueAnyway": "Entiendo, añadir detalles de todas formas",
        "skipAndGetGuidance": "Obtener orientación sin compartir detalles",
        "findLawyer": "Ayúdeme a encontrar un abogado"
      },
      "clearSession": {
        "button": "Borrar mi sesión",
        "confirm": "¿Borrar los datos del caso?",
        "description": "Se solicitará el borrado de la orientación de esta sesión del navegador. Espere la confirmación.",
        "cancel": "Cancelar",
        "cleared": "Sesión eliminada correctamente"
      }
    },
    "dashboard": {
      "title": "Panel de Orientación Legal",
      "generatedOn": "Generado el",
      "hideDetails": "Ocultar Detalles",
      "showDetails": "Mostrar Detalles",
      "newSession": "Iniciar una nueva sesión",
      "close": "Cerrar",
      "print": "Imprimir",
      "exportPDF": "Exportar PDF",
      "nextStep": {
        "label": "Comience aquí",
        "title": "Revise sus próximos pasos prácticos",
        "description": "Comience con el plan práctico y luego use la línea de tiempo y los plazos para prepararse para lo que sigue.",
        "button": "Ver el plan práctico"
      },
      "summary": {
        "charges": "Cargos",
        "jurisdiction": "Su Estado",
        "currentStage": "Etapa Actual",
        "progress": "Progreso",
        "actionsCompleted": "Acciones Completadas",
        "protected": "Protegido"
      },
      "criticalAlerts": {
        "title": "Alertas Críticas - Acción Requerida"
      },
      "upcomingDeadlines": {
        "title": "Plazos Próximos"
      },
      "immediateActions": {
        "title": "Qué Importa Ahora",
        "completed": "Completadas: {{count}} de {{total}} acciones"
      },
      "practicalPlan": {
        "title": "Empiece con pasos prácticos",
        "subtitle": "Concéntrese en lo que puede hacer hoy para que la vida diaria y su próxima cita sean más manejables.",
        "organize": "Guarde en un mismo lugar los documentos del tribunal, los detalles de sus citas y los contactos importantes.",
        "calendar": "Anote en un calendario las próximas citas y fechas judiciales que aparezcan en sus documentos.",
        "everydaySupport": "Elija una necesidad cotidiana que pueda atender hoy: vivienda, comida, trabajo, cuidado infantil, transporte o bienestar.",
        "completed": "Completados: {{count}} de {{total}} pasos prácticos",
        "resourcesTitle": "Encuentre apoyo e información",
        "findLegalHelp": "Encuentre ayuda legal",
        "findLegalHelpDescription": "Busque un defensor público o asistencia legal cerca de usted.",
        "findCourt": "Encuentre su tribunal",
        "findCourtDescription": "Busque el sitio web, la dirección y la información de contacto del tribunal.",
        "lifeSupport": "Obtenga apoyo para usted y su familia",
        "lifeSupportDescription": "Encuentre ayuda con vivienda, comida, trabajo, transporte, cuidado infantil o bienestar.",
        "legalInformationTitle": "Información del caso para revisar",
        "legalInformationDescription": "Estos son temas legales generales que pueden ser importantes. No son instrucciones personales; un abogado puede explicarle cómo se aplican a su situación.",
        "talkToLawyer": "Para decisiones específicas de su caso, consulte con un abogado calificado."
      },
      "caseTimeline": {
        "title": "Cronología del Caso",
        "progress": "Progreso del Caso",
        "current": "Actual"
      },
      "estimateDeadlines": {
        "notice": "Estos plazos son estimaciones generales: los plazos exactos de su estado pueden ser diferentes. Revise los documentos del tribunal o el sitio web del tribunal de su estado para conocer las fechas reales de su caso.",
        "findCourt": "Encuentre el sitio web del tribunal de su estado"
      },
      "uncertaintyDisclosures": {
        "defaultCharge": {
          "area": "Orientación Específica para Este Cargo No Disponible",
          "note": "No tenemos orientación detallada para este tipo específico de cargo. La información mostrada es general y aplica a la mayoría de los casos penales. Un abogado familiarizado con este tipo de cargo en su estado tendrá orientación más específica."
        },
        "dmiHearingVariation": "Los plazos para solicitar una audiencia ante el DMV y el momento en que comienzan varían según el estado y el tipo de aviso. El aviso correspondiente y la información del DMV estatal identifican el proceso aplicable.",
        "publicDefenderIncome": "Aproximado — la elegibilidad es determinada por el tribunal, no por estas cifras."
      },
      "nextSteps": {
        "title": "Próximos Pasos"
      },
      "yourRights": {
        "title": "Sus Derechos"
      },
      "localResources": {
        "title": "Recursos Locales"
      },
      "evidenceToGather": {
        "title": "Temas de evidencia para revisar con un abogado",
        "warning": "La forma de manejar la evidencia depende de los hechos y de la ley de su caso. Los temas a continuación pueden ayudarle a preparar preguntas para un abogado calificado antes de tomar decisiones relacionadas con la evidencia."
      },
      "importantWarnings": {
        "title": "Advertencias Importantes"
      },
      "courtPreparation": {
        "title": "Preparación para la Corte"
      },
      "actionsToAvoid": {
        "title": "Preguntas para discutir antes de actuar",
        "description": "Los temas a continuación pueden afectar un caso. Son información general, no una lista de instrucciones personales; un abogado puede aconsejarle sobre las decisiones en su situación."
      },
      "warningsAndPrep": {
        "thingsToReview": "Aspectos para revisar",
        "courtInformation": "Información judicial para revisar"
      },
      "supportResources": {
        "title": "Recursos de Apoyo Para Usted",
        "subtitle": "Basado en lo que nos dijo que le preocupa, aquí hay recursos que pueden ayudar:",
        "viewAll": "Ver Todos los Recursos de Apoyo"
      },
      "privacyNotice": {
        "title": "Su Privacidad está Protegida",
        "text": "Esta orientación se genera a partir de sus datos. Los registros de caso se guardan en memoria, no en una base permanente, y generalmente caducan en 6 horas o al reiniciar.",
        "encrypted": "Los datos se cifran en tránsito; los registros temporales quedan en memoria del servidor",
        "autoDelete": "Los registros de caso generalmente caducan de la memoria en 6 horas",
        "piiRedacted": "La redacción automática intenta quitar identificadores comunes antes del procesamiento con IA",
        "deleteNow": "Eliminar Mis Datos Ahora",
        "deleteNote": "Borra las respuestas de recuperación de esta pestaña y solicita a OpenDefender que elimine los datos del caso. La retención del proveedor es independiente."
      }
    }
  },
  "getStartedMenu": {
    "main": {
      "title": "¿Qué Necesita?",
      "caseGuidance": {
        "title": "Obtener Orientación para Mi Caso",
        "description": "Orientación legal personalizada basada en su situación"
      },
      "immigration": {
        "title": "Aplicación de Inmigración",
        "description": "Derechos durante encuentros con ICE y deportación"
      },
      "legalRights": {
        "title": "Información de Derechos Legales",
        "description": "Derechos constitucionales y procesos legales"
      },
      "legalAid": {
        "title": "Recursos y Apoyo de Asistencia Legal",
        "description": "Encuentre ayuda legal y servicios de apoyo"
      },
      "lawsRecords": {
        "title": "Leyes y Documentos",
        "description": "Buscar estatutos, jurisprudencia, registros judiciales y guías de documentos"
      },
      "attorneyTools": {
        "title": "Herramientas para Abogados",
        "description": "Redacción de documentos y recursos para profesionales legales"
      },
      "resources": {
        "title": "Recursos",
        "description": "Asistencia legal, servicios de apoyo, leyes, registros judiciales y documentos"
      }
    },
    "resourcesSubmenu": {
      "title": "Recursos",
      "backButton": "Volver al Menú Principal",
      "legalAid": "Recursos y Apoyo de Asistencia Legal",
      "lawsRecords": "Leyes y Documentos",
      "lifeSupport": "Recursos de Apoyo para la Vida"
    },
    "legalRightsSubmenu": {
      "title": "Información de Derechos Legales",
      "backButton": "Volver al Menú Principal",
      "constitutionalRights": "Sus Derechos Legales",
      "criminalJusticeProcess": "Proceso de Justicia Criminal",
      "caseTimeline": "Línea de Tiempo y Proceso",
      "quickReference": "Tarjetas de Referencia Rápida",
      "searchSeizure": "Registro e Incautación",
      "assistingFriends": "Ayudar a Amigos o Familiares",
      "legalGlossary": "Glosario Legal"
    },
    "legalAidSubmenu": {
      "title": "Recursos y Apoyo de Asistencia Legal",
      "backButton": "Volver a Recursos",
      "publicDefender": "Encontrar Defensor Público",
      "legalAidOrgs": "Organizaciones de Asistencia Legal",
      "diversionPrograms": "Programas de Desviación",
      "recordsExpungement": "Eliminación de Antecedentes"
    },
    "lawsRecordsSubmenu": {
      "title": "Leyes y Documentos",
      "backButton": "Volver a Recursos",
      "courtRecords": "Búsqueda de Registros Judiciales",
      "statutes": "Búsqueda de Estatutos",
      "documentLibrary": "Biblioteca de Documentos"
    },
    "immigrationSubmenu": {
      "title": "Aplicación de Inmigración",
      "backButton": "Volver al Menú Principal",
      "generalInfo": "Información General",
      "situationalGuides": "Guías Situacionales",
      "knowYourRights": "Conozca Sus Derechos",
      "findDetained": "Encontrar a una Persona Detenida",
      "findLawyer": "Encontrar un Abogado"
    }
  },
  "case": {
    "hero": {
      "title": "Orientación de Caso",
      "subtitle": "Obtenga Orientación Personalizada",
      "description": "Responda algunas preguntas sobre su situación para recibir orientación legal personalizada, próximos pasos y recursos específicos para su caso y jurisdicción.",
      "startButton": "Iniciar Evaluación Personalizada",
      "startHere": "Comience aquí",
      "alternativeStartPrefix": "Empiece con",
      "alternativeOr": "o",
      "alternativeStartLabel": "Guía de las primeras 24 horas",
      "privacyNote": "Sus respuestas se guardan temporalmente en memoria y generalmente caducan en 6 horas"
    },
    "howItWorks": {
      "title": "Cómo Funciona la Orientación Personalizada",
      "step1Title": "Responda Preguntas",
      "step1Desc": "Díganos sobre su estado, cargos y dónde está en el proceso legal",
      "step2Title": "Organizamos la información",
      "step2Desc": "Sus respuestas ayudan a organizar información general sobre su estado, cargos y etapa del caso",
      "step3Title": "Lea su hoja de ruta",
      "step3Desc": "Lea sobre procedimientos habituales, posibles plazos y temas para conversar con un abogado",
      "step4Title": "Conéctese con Ayuda",
      "step4Desc": "Acceda a recursos locales, abogados y organizaciones de apoyo"
    },
    "benefits": {
      "title": "Lo Que Recibirá",
      "nextStepsTitle": "Resumen del proceso",
      "nextStepsDesc": "Información general sobre lo que suele ocurrir en la etapa de su caso",
      "deadlinesTitle": "Plazos Importantes",
      "deadlinesDesc": "Plazos generales para comparar con sus avisos y la información del tribunal o la agencia",
      "rightsTitle": "Sus Derechos",
      "rightsDesc": "Información sobre derechos legales y preguntas sobre su posible aplicación",
      "resourcesTitle": "Recursos Locales",
      "resourcesDesc": "Defensores públicos, organizaciones de asistencia legal y servicios de apoyo en su área",
      "warningsTitle": "Advertencias Importantes",
      "warningsDesc": "Cuestiones legales habituales que pueden requerir asesoramiento sobre el caso",
      "legalInfoTitle": "Información Legal",
      "legalInfoDesc": "Explicaciones legales y enlaces a fuentes disponibles; no determinan qué ley rige su caso"
    },
    "loading": {
      "title": "Generando su Guía del Caso",
      "titleRules": "Preparando su orientación...",
      "stage0": "Analizando los detalles de su caso...",
      "stage20": "Escribiendo su Guía del Caso...",
      "stage55": "Organizando la información...",
      "stage88": "Preparando los enlaces disponibles a fuentes...",
      "almostDone": "Casi listo...",
      "complete": "Completado",
      "cancel": "Cancelar",
      "timedOutTitle": "Esto está tardando más de lo esperado",
      "timedOut": "La solicitud de orientación tardó demasiado en terminar. Sus respuestas siguen aquí, así que puede intentarlo de nuevo sin empezar desde cero.",
      "retryFailedTitle": "No se pudo completar el intento",
      "retryFailed": "No se pudo completar ese intento. Sus respuestas siguen aquí, así que puede intentarlo de nuevo con una verificación nueva.",
      "offlineRecoveryTitle": "Parece que no tiene conexión a internet",
      "offlineRecovery": "No pudimos completar la recuperación porque su dispositivo está sin conexión. Conéctese a internet y vuelva a intentarlo. Sus respuestas siguen aquí.",
      "recoveryTitle": "Elija cómo continuar",
      "recoveryDescription": "Puede volver a intentar la orientación personalizada, cambiar a una guía más rápida basada en reglas o revisar primero sus respuestas.",
      "retryAI": "Volver a intentar la orientación con IA",
      "retryVerification": "Complete la verificación anterior para volver a intentar la orientación con IA.",
      "useRules": "Usar la guía más rápida basada en reglas",
      "reviewAnswers": "Revisar mis respuestas",
      "phaseLabel": "Fases de generación de la orientación",
      "generationPhase": "Creando la guía de su caso",
      "sourceCheckPhase": "Verificando fuentes legales",
      "rulesPhase": "Preparando la guía basada en reglas"
    },
    "privacy": {
      "title": "Cómo manejamos su información",
      "subtitle": "Tomamos su privacidad en serio. Así es como protegemos su información.",
      "noStorageTitle": "Procesamiento Temporal",
      "noStorageDesc": "Los datos del caso usan memoria temporal del servidor y pueden enviarse a Anthropic para orientación con IA",
      "sessionOnlyTitle": "Retención por el proveedor de IA",
      "sessionOnlyDesc": "Si usa la orientación con IA, Anthropic puede conservar lo que usted envía y las respuestas durante más tiempo que OpenDefender.",
      "autoDeleteTitle": "Vencimiento del registro",
      "autoDeleteDesc": "El registro de su caso en OpenDefender normalmente caduca al cabo de unas 6 horas. Puede caducar antes si se reinicia el servicio.",
      "anonymousTitle": "Sin Cuenta Pública",
      "anonymousDesc": "No se requiere una cuenta pública; se usa una cookie esencial y metadatos operativos",
      "disclaimer": "Esta herramienta proporciona información y orientación legal general únicamente. No sustituye el asesoramiento legal profesional. Siempre consulte con un abogado calificado para obtener asesoramiento específico a su caso.",
      "getStartedButton": "Comenzar Ahora",
      "learnRightsButton": "Conozca sus derechos",
      "footerBanner": "Usamos una cookie de 6 horas y registros temporales de caso en memoria. Consulte la Política de Privacidad."
    },
    "exitWarning": {
      "title": "Antes de Irse",
      "message": "Su orientación personalizada no ha sido exportada. OpenDefender no mantiene una biblioteca permanente de casos, por lo que la copia del navegador puede perderse si se va. Los registros temporales y del proveedor siguen la Política de Privacidad.",
      "export": "Exportar",
      "proceed": "Continuar"
    },
    "clearSession": {
      "title": "Borrar Datos de Sesión",
      "message": "Se solicitará el borrado de la orientación de esta sesión del navegador. Se borrarán los chats y las respuestas guardadas en las pestañas abiertas, se detendrá la orientación en curso y se solicitará la cancelación de los lotes de documentos. La Política de Privacidad explica los plazos de conservación de los proveedores y de los registros operativos.",
      "confirm": "Borrar Sesión",
      "clearing": "Borrando…",
      "cancel": "Cancelar",
      "localTitle": "Se borraron las respuestas locales",
      "localMessage": "No se encontraron registros activos en el servidor para esta sesión del navegador.",
      "successTitle": "Sesión Borrada",
      "successMessage": "Se borró la orientación sobre casos de esta sesión del navegador.",
      "errorTitle": "Error",
      "errorMessage": "Se borraron las respuestas guardadas en esta pestaña. No se pudo confirmar el borrado en el servidor. Vuelva a intentarlo."
    },
    "sessionExpired": {
      "answersCleared": "Esta sesión terminó. Se borraron las respuestas guardadas en esta pestaña.",
      "title": "Su sesión ha expirado",
      "message": "Esta orientación ya no está disponible porque el registro temporal de OpenDefender caducó o se borró. La retención de proveedores y operaciones se explica en la Política de Privacidad.",
      "cta": "Iniciar un nuevo cuestionario",
      "subtext": "Su nueva orientación será igual de detallada. Solo toma unos minutos."
    }
  },
  "rights": {
    "design": {
      "search": "Registros e incautaciones",
      "immigration": "¿Busca información sobre derechos de inmigración?",
      "explainer": {
        "title": "¿Cuándo se aplica Miranda?",
        "intro": "Explore a su propio ritmo las dos condiciones que dan lugar al requisito de advertencia.",
        "custody": "Custodia",
        "interrogation": "Interrogatorio",
        "count": "Paso {{step}} de {{total}}",
        "back": "Atrás",
        "next": "Siguiente",
        "replay": "Repetir",
        "transcript": "Leer la explicación completa sin animación",
        "note": "Esta es una explicación simplificada, no una evaluación de su encuentro. El contexto y las excepciones importan, incluida la excepción de seguridad pública. Consulte a un abogado sobre sus circunstancias.",
        "source": "Fuente: Constitución anotada · Interrogatorio bajo custodia",
        "exceptions": "Excepciones a Miranda",
        "steps": [
          {
            "title": "Hablar con la policía no es el único criterio.",
            "body": "Para Miranda, las cuestiones centrales son la custodia y el interrogatorio. Una conversación con un agente no establece, por sí sola, ambas condiciones."
          },
          {
            "title": "Considere las circunstancias.",
            "body": "La custodia generalmente implica un arresto formal o una restricción comparable. Los tribunales evalúan la situación objetivamente; no toda detención constituye custodia a efectos de Miranda."
          },
          {
            "title": "Más que preguntas directas.",
            "body": "El interrogatorio incluye las preguntas y su equivalente funcional: palabras o acciones policiales que los agentes deberían saber que tienen una probabilidad razonable de provocar una respuesta incriminatoria."
          },
          {
            "title": "Las advertencias generalmente preceden al interrogatorio bajo custodia.",
            "body": "Ambas condiciones importan. Determinar si Miranda se aplica requiere contexto, y existen excepciones. Esta ilustración no puede determinar lo ocurrido en un caso particular."
          }
        ]
      }
    },
    "hero": {
      "title": "Conozca sus Derechos Legales",
      "subtitle": "Entender sus derechos constitucionales y legales es el primer paso para protegerse dentro del sistema de justicia penal.",
      "nextStep": "Vea la referencia rápida de derechos",
      "nextStepDescription": "Comience con la referencia rápida y luego abra el detalle que corresponda a su situación."
    },
    "quickRights": {
      "title": "Derechos Esenciales que Todos Deben Conocer",
      "silent": {
        "title": "Derecho a Permanecer en Silencio",
        "description": "No tiene que responder preguntas más allá de la identificación básica",
        "detailedExplanation": "La Quinta Enmienda le protege contra la auto-incriminación, lo que significa que no puede ser obligado a testificar contra usted mismo. Solo necesita proporcionar información de identificación básica como su nombre y dirección - más allá de eso, tiene el derecho absoluto de negarse a responder cualquier pregunta de las autoridades sin un abogado presente. Todo lo que diga puede ser usado en su contra en la corte, por lo que ejercer este derecho le protege de hacer declaraciones que podrían perjudicar su defensa, incluso si cree que es inocente."
      },
      "attorney": {
        "title": "Derecho a un Abogado",
        "description": "Representación legal gratuita si no puede pagarla",
        "detailedExplanation": "La Sexta Enmienda garantiza su derecho a asesoría legal en procedimientos criminales. Si no puede pagar un abogado, el tribunal debe asignarle un defensor público sin costo — esto aplica a cualquier caso criminal donde la cárcel sea una pena posible. Invoque su derecho a un abogado inmediatamente al ser arrestado y antes de responder cualquier pregunta. En su primera comparecencia, dígale al juez que necesita un abogado de oficio."
      },
      "phoneCall": {
        "title": "Contacto con un abogado",
        "description": "Acceso a un abogado; las reglas telefónicas varían según el estado y el centro",
        "detailedExplanation": `${reviewedRightsCopy.phoneDetail} ${reviewedRightsCopy.callsDetail}`
      },
      "knowCharges": {
        "title": "Derecho a Conocer los Cargos",
        "description": "Debe ser informado de las acusaciones en su contra",
        "detailedExplanation": "Tiene derecho a conocer los cargos en su contra. La primera comparecencia suele ocurrir entre 24 y 72 horas, según el estado y si está bajo custodia; la lectura de cargos puede ocurrir después. No es un plazo universal. Los documentos del tribunal y su abogado pueden confirmar el calendario y las reglas aplicables."
      }
    },
    "printableCards": {
      "title": "Tarjetas de Referencia Rápida Imprimibles",
      "description": "Guarde o imprima guías breves sobre sus derechos durante encuentros con la policía y etapas comunes de la corte.",
      "button": "Abrir Tarjetas Imprimibles de Derechos"
    },
    "detailedRights": {
      "title": "Sus Derechos Constitucionales en Detalle",
      "tabs": {
        "miranda": "Advertencia Miranda",
        "arrest": "Durante el Arresto",
        "court": "En la Corte",
        "prison": "Si es Condenado"
      },
      "miranda": {
        "title": "Advertencia Miranda",
        "completeWarning": "La Advertencia Miranda Completa:",
        "warning1": "Tiene derecho a permanecer en silencio.",
        "warning2": "Todo lo que diga puede y será usado en su contra en un tribunal de justicia.",
        "warning3": "Tiene derecho a un abogado.",
        "warning4": "Si no puede pagar un abogado, se le proporcionará uno.",
        "warning5": "¿Entiende los derechos que acabo de leerle?",
        "warning6": "Con estos derechos en mente, ¿desea hablar conmigo?",
        "whenApply": "Cuándo se Aplican los Derechos Miranda:",
        "apply1": "Cuando está bajo custodia policial Y siendo interrogado",
        "apply2": "No se requieren para paradas de tráfico o interrogatorios voluntarios",
        "apply3": "Deben darse antes de que comience el interrogatorio bajo custodia",
        "apply4": "Puede invocar estos derechos en cualquier momento durante el interrogatorio",
        "alertTitle": "Importante:",
        "alertText": "Si la policía no lee los derechos Miranda, las declaraciones hechas durante el interrogatorio bajo custodia pueden ser inadmisibles en la corte, pero esto no descarta automáticamente su caso."
      },
      "arrest": {
        "title": "Derechos Durante el Arresto",
        "keyPoints": "Qué saber durante un arresto:",
        "c1": "Su derecho a guardar silencio significa que no está obligado a responder preguntas policiales más allá de identificarse en la mayoría de los estados. Invocarlo requiere una declaración verbal clara.",
        "c2": "Las garantías Miranda durante un interrogatorio bajo custodia incluyen el derecho a guardar silencio y a solicitar un abogado; estas protecciones no dependen de que se hayan presentado cargos formales. El derecho a un abogado de la Sexta Enmienda comienza cuando se inicia el proceso penal formal, no por el solo hecho del arresto. Esto incluye una comparecencia inicial ante un juez en la que se informa de la acusación y se restringe la libertad, incluso antes de una acusación formal por un gran jurado o de la audiencia formal de lectura de cargos. Una solicitud clara de un abogado durante un interrogatorio bajo custodia exige que el interrogatorio se detenga. Por regla general, la policía no puede reanudarlo sin un abogado presente; hay excepciones, como cuando la persona inicia otra conversación y renuncia válidamente al derecho, o tras una interrupción de la custodia que cumpla los requisitos legales.",
        "c3": "Consentir un registro de su persona, vehículo o domicilio no es obligatorio en la mayoría de situaciones. La policía necesita una orden judicial o una excepción legal reconocida para la mayoría de los registros.",
        "c4": "La resistencia física a un arresto — incluso uno ilegal — normalmente conlleva cargos penales adicionales. Los tribunales han sostenido que el remedio para un arresto ilegal es el recurso legal posterior, no la resistencia en el momento.",
        "c5": "Todo lo que diga a la policía desde el momento del arresto puede usarse como prueba, independientemente de la intención. Las declaraciones destinadas a explicar la situación a menudo la complican.",
        "shouldDo": "Lo Que Debe Hacer:",
        "do1": "Manténgase calmado y no resista el arresto",
        "do2": "Mantenga sus manos visibles",
        "do3": "Ejerza su derecho a permanecer en silencio",
        "do4": "Solicite un abogado inmediatamente",
        "do5": "Recuerde detalles para su abogado más tarde",
        "shouldNotDo": "Lo Que NO Debe Hacer:",
        "dont1": "No huya ni resista físicamente",
        "dont2": "No discuta con la policía",
        "dont3": "No consienta registros",
        "dont4": "No responda preguntas sin un abogado",
        "dont5": "No firme nada",
        "policePowers": "Poderes Policiales Durante el Arresto:",
        "power1": "Pueden registrarle a usted y el área inmediata en busca de armas/evidencia",
        "power2": "Pueden incautar artículos a la vista",
        "power3": "Pueden registrar su vehículo si es arrestado durante una parada de tráfico",
        "power4": "No pueden registrar su teléfono sin una orden (en la mayoría de los casos)"
      },
      "court": {
        "title": "Derechos en la Corte",
        "constitutional": "Derechos Legales:",
        "right1": "Derecho a un juicio justo y rápido",
        "right2": "Derecho a un jurado imparcial",
        "right3": "Derecho a confrontar a los testigos",
        "right4": "Derecho a presentar una defensa",
        "right5": "Derecho a apelar la condena",
        "burdenProof": "Carga de la Prueba:",
        "burden1": "La fiscalía debe probar la culpabilidad más allá de una duda razonable",
        "burden2": "Se presume que es inocente hasta que se demuestre su culpabilidad",
        "burden3": "No tiene que probar su inocencia",
        "burden4": "Tiene derecho a no testificar",
        "etiquetteTitle": "Etiqueta en la Corte:",
        "etiquetteText": "Vístase apropiadamente, llegue a tiempo, póngase de pie cuando entre el juez, diríjase al juez como \"Su Señoría\" y deje que su abogado hable por usted."
      },
      "prison": {
        "title": "Derechos Si es Condenado",
        "continuing": "Derechos Continuos:",
        "right1": "Derecho a apelar su condena",
        "right2": "Derecho a representación legal para la apelación",
        "right3": "Derecho a un trato humano en prisión",
        "right4": "Derecho a atención médica",
        "right5": "Derecho a practicar su religión",
        "right6": "Derecho a comunicarse con la familia (con restricciones)",
        "afterRelease": "Después de la Liberación:",
        "after1": "Posible supervisión de libertad condicional o libertad bajo palabra",
        "after2": "Posibles restricciones de empleo",
        "after3": "Pérdida de ciertos derechos civiles (votar, armas de fuego)",
        "after4": "Consecuencias migratorias para no ciudadanos",
        "after5": "Posible eliminación o sellado de antecedentes",
        "collateralTitle": "Consecuencias Colaterales:",
        "collateralText": "Las condenas penales pueden afectar el empleo, la vivienda, las licencias profesionales, la ayuda estudiantil y el estatus migratorio. Discuta esto con su abogado."
      }
    },
    "disclaimer": {
      "title": "Importante:",
      "text": "Esta información es solo para educación general. No constituye asesoramiento legal y el uso de este sitio no crea una relación abogado-cliente. La información aquí no está protegida por privilegio legal. Las leyes varían según el estado. Consulte a un abogado autorizado sobre su situación específica.",
      "needHelp": "¿Necesita Ayuda Legal Inmediata?",
      "emergencyAid": "Asistencia Legal de Emergencia",
      "caseGuidance": "Obtener Orientación de Caso"
    }
  },
  "immigration": {
    "common": {
      "importantLabel": "Importante:"
    },
    "hero": {
      "title1": "Cumplimiento de Inmigración",
      "title2": "Conozca sus Derechos",
      "subtitle": "Información esencial sobre derechos tanto para ciudadanos como para no ciudadanos durante encuentros con ICE y procesos de deportación",
      "nextStep": "Vea los recursos de emergencia"
    },
    "criticalAlert": {
      "title": "CRÍTICO:",
      "text": "Estos derechos se aplican a TODAS las personas en los Estados Unidos, sin importar su estatus migratorio. Usted tiene protecciones constitucionales incluso durante acciones de cumplimiento de inmigración."
    },
    "aosNotice": {
      "date": "Actualización de Política — Mayo 2026",
      "title": "USCIS cambia cómo se evalúan las solicitudes de tarjeta de residencia dentro de los EE.UU.",
      "body": "El 22 de mayo de 2026, USCIS emitió el memorando de política PM-602-0199 que indica que el ajuste de estatus — solicitar una tarjeta de residencia mientras se está físicamente en los EE.UU. — ahora se trata como una medida discrecional extraordinaria en lugar de un beneficio estándar. La vía predeterminada es el procesamiento consular en una Embajada o Consulado de los EE.UU. en el extranjero. Esto afecta a las personas que actualmente están en los EE.UU. y que son elegibles para una tarjeta de residencia y planeaban solicitar dentro del país. Incluso los solicitantes que cumplen con todos los requisitos legales pueden ser denegados bajo esta política.",
      "cta": "Un abogado de inmigración puede explicar lo que esto significa para una situación específica."
    },
    "rapidResponse": {
      "title": "Emergencia: Líneas de Respuesta Rápida",
      "subtitle": "Llame de inmediato si usted o alguien que conoce está siendo señalado por las autoridades de inmigración",
      "selectorLabel": "Ver líneas para su área",
      "textTo": "Enviar texto al",
      "languagesLabel": "Idiomas:",
      "verifiedLabel": "Verificado",
      "nationalAlwaysTitle": "Líneas nacionales — disponibles en todo el país",
      "fullDirectoryLink": "Ver directorio nacional completo (NNIRR)",
      "lastVerifiedNote": "Números verificados en junio de 2026. Si un número parece incorrecto, contáctenos."
    },
    "emergencyRights": {
      "title": "Derechos Inmediatos Durante Encuentros con ICE",
      "subtitle": "Estos derechos se aplican a TODOS - ciudadanos, no ciudadanos, personas documentadas e indocumentadas",
      "constitutionalTitle": "Sus Derechos Legales",
      "constitutionalRights": {
        "silent": {
          "title": "Derecho a Permanecer en Silencio:",
          "text": "NO tiene que responder preguntas sobre su estatus migratorio, nacionalidad o dónde nació."
        },
        "refuseSearch": {
          "title": "Derecho a Rechazar Registros:",
          "text": "Puede negarse a consentir un registro de usted mismo, sus pertenencias, automóvil o casa."
        },
        "attorney": {
          "title": "Derecho a un Abogado:",
          "text": "Tiene derecho a hablar con un abogado antes de responder preguntas."
        },
        "interpreter": {
          "title": "Derecho a un Intérprete:",
          "text": "Tiene derecho a un intérprete durante los procedimientos."
        }
      },
      "whatNotToDoTitle": "Qué NO Hacer",
      "whatNotToDo": {
        "lie": {
          "title": "No mienta ni proporcione documentos falsos:",
          "text": "Esto puede usarse en su contra en la corte de inmigración."
        },
        "run": {
          "title": "No huya ni resista:",
          "text": "Esto puede llevar a cargos criminales adicionales."
        },
        "sign": {
          "title": "No firme nada:",
          "text": "Sin entender lo que dice o sin hablar primero con un abogado."
        },
        "carryDocuments": {
          "title": "No porte documentos extranjeros:",
          "text": "A menos que la ley lo requiera (como una licencia de conducir)."
        }
      }
    },
    "deportationPhases": {
      "title": "Fases del Proceso de Deportación",
      "subtitle": "Entendiendo cada etapa de los procedimientos de cumplimiento de inmigración",
      "phase1": {
        "title": "Fase 1: Encuentro Inicial con ICE",
        "rightsTitle": "Sus Derechos:",
        "rights": {
          "askLeave": "Pregunte si puede irse libremente",
          "warrant": "Solicite ver una orden antes de permitir la entrada a su hogar",
          "silent": "Permanezca en silencio sobre su estatus migratorio",
          "attorney": "Solicite un abogado inmediatamente"
        },
        "expectTitle": "Qué Esperar:",
        "expect": {
          "approach": "Los agentes de ICE pueden acercarse en casa, trabajo o en público",
          "documents": "Pueden solicitar identificación y documentos de inmigración",
          "adminWarrant": "Orden administrativa ≠ orden judicial",
          "detention": "Puede ser detenido si creen que es removible"
        }
      },
      "phase2": {
        "title": "Fase 2: Detención de Inmigración",
        "rightsTitle": "Sus Derechos en Detención:",
        "rights": {
          "phone": "Derecho a hacer llamadas telefónicas a familia y abogado",
          "consulate": "Derecho a contactar su consulado (no ciudadanos)",
          "interpreter": "Derecho a intérpretes durante los procedimientos",
          "charges": "Derecho a ser informado de los cargos en su contra",
          "bond": "Derecho a solicitar audiencia de fianza (en la mayoría de los casos)"
        },
        "importantTitle": "Importante Saber:",
        "important": {
          "duration": "La detención puede durar semanas, meses o más",
          "nta": "Recibirá un Aviso de Comparecencia (NTA)",
          "mandatory": "Algunas personas están sujetas a detención obligatoria",
          "bondAmount": "Los montos de fianza varían ampliamente ($1,500 - $25,000+)",
          "criminal": "Ciertas condenas penales afectan la elegibilidad de fianza"
        }
      },
      "phase3": {
        "title": "Fase 3: Procedimientos de Corte de Inmigración",
        "rightsTitle": "Derechos en la Corte:",
        "rights": {
          "attorney": "Derecho a un abogado (a su propio costo)",
          "interpreter": "Derecho a un intérprete",
          "examine": "Derecho a examinar evidencia en su contra",
          "present": "Derecho a presentar evidencia y testigos",
          "appeal": "Derecho a apelar decisiones negativas"
        },
        "outcomesTitle": "Resultados Posibles:",
        "outcomes": {
          "relief": "Alivio de remoción: Asilo, cancelación, ajuste",
          "voluntary": "Salida voluntaria: Salir a su propio costo",
          "removal": "Orden de remoción: Deportación forzada",
          "continuances": "Aplazamientos: Caso pospuesto por varias razones",
          "closure": "Cierre administrativo: Caso cerrado temporalmente"
        }
      },
      "phase4": {
        "title": "Fase 4: Apelaciones y Remoción Final",
        "rightsTitle": "Derechos de Apelación:",
        "rights": {
          "deadline": "Plazo de 30 días para presentar apelación ante la Junta de Apelaciones de Inmigración (BIA)",
          "federal": "Posible revisión de corte federal después de decisión de BIA",
          "stay": "Suspensión de remoción mientras la apelación está pendiente (si se solicita)",
          "motions": "Mociones para reabrir/reconsiderar en ciertas circunstancias"
        },
        "processTitle": "Proceso de Remoción Final:",
        "process": {
          "schedule": "ICE programa la fecha de remoción después de la orden final",
          "period": "Período de remoción de 90 días (puede extenderse)",
          "refusal": "Los países pueden negarse a aceptar retornados",
          "supervision": "Algunos individuos pueden ser liberados bajo supervisión",
          "bar": "La entrada futura a EE.UU. puede estar prohibida por años"
        }
      }
    },
    "specialProtections": {
      "title": "Protecciones Especiales",
      "subtitle": "Derechos y protecciones adicionales para poblaciones vulnerables",
      "usCitizens": {
        "title": "Ciudadanos Estadounidenses",
        "items": {
          "noDeportation": "No pueden ser deportados (protección constitucional)",
          "detained": "Pueden ser detenidos si se cuestiona su identidad",
          "proof": "Deben portar prueba de ciudadanía",
          "contact": "Contacte familia/abogado inmediatamente si es detenido",
          "complaints": "Presente quejas si sus derechos son violados"
        }
      },
      "vulnerable": {
        "title": "Poblaciones Vulnerables",
        "pregnant": "Mujeres embarazadas: Determinación especial de custodia",
        "nursing": "Madres lactantes: Alternativas de detención familiar extendida",
        "minors": "Menores: Procedimientos y protecciones especiales",
        "mentallyIll": "Enfermos mentales: Evaluaciones de competencia requeridas",
        "trafficking": "Víctimas de tráfico: Protecciones de visa especiales"
      },
      "sanctuary": {
        "title": "Jurisdicciones Santuario",
        "items": {
          "policies": "Políticas locales que limitan la cooperación con ICE",
          "notice": "Aviso anticipado de operaciones de ICE (algunas áreas)",
          "know": "Conozca las políticas de su jurisdicción local",
          "canOperate": "ICE aún puede operar en áreas santuario",
          "contact": "Contacte grupos locales de derechos de inmigrantes"
        }
      }
    },
    "resources": {
      "title": "Recursos y Contactos Adicionales",
      "subtitle": "Números telefónicos críticos y recursos para emergencias de inmigración",
      "hotlines": {
        "title": "Líneas Directas Nacionales",
        "nif": {
          "name": "Foro Nacional de Inmigración",
          "number": "1-800-954-6287",
          "description": "Línea directa de defensa contra deportación 24/7"
        },
        "aclu": {
          "name": "ACLU",
          "number": "Envíe \"IMMIGRANT\" al 88823",
          "description": "Información sobre conozca sus derechos"
        },
        "doj": {
          "name": "Oficina Ejecutiva del DOJ para Revisión de Inmigración",
          "number": "1-800-898-7180",
          "description": "Lista de abogados e información de audiencias"
        }
      },
      "locators": {
        "title": "Servicios de Localización",
        "iceDetainee": {
          "name": "Localizador de Detenidos de ICE",
          "url": "ice.gov/detain/ice-ero/locate-detainee",
          "description": "Encuentre individuos detenidos bajo custodia de ICE"
        },
        "legalServices": {
          "name": "Red de Defensores de Inmigración",
          "url": "immigrationadvocates.org/nonprofit/legaldirectory",
          "description": "Encuentre servicios legales de inmigración gratuitos y de bajo costo"
        },
        "consulate": {
          "name": "Localizador de Consulados",
          "url": "state.gov/foreign-embassies",
          "description": "Encuentre el consulado de su país en EE.UU."
        }
      },
      "prepareTitle": "Prepárese Ahora",
      "prepare": {
        "plan": "Cree un plan de emergencia familiar",
        "documents": "Mantenga documentos importantes en un lugar seguro",
        "attorney": "Conozca la información de contacto de un abogado de inmigración",
        "redCard": "Porte una \"tarjeta roja\" de inmigración con sus derechos",
        "trustee": "Designe una persona de confianza para decisiones sobre el cuidado de niños"
      }
    },
    "finalCta": {
      "title": "Obtenga Ayuda Adicional",
      "rights": "Aprenda sus Derechos Generales",
      "local": "Encuentre Recursos Locales"
    },
    "hub": {
      "detailedGuides": {
        "title": "Guías Detalladas",
        "subtitle": "Información detallada sobre temas específicos de inmigración",
        "dacaCard": {
          "title": "Información de DACA y TPS",
          "description": "Elegibilidad, fechas límite de renovación, y qué hacer si su estatus expira"
        },
        "raidsCard": {
          "title": "Redadas en el Trabajo",
          "description": "Sus derechos durante acciones de ICE, lo que los empleadores deben hacer"
        },
        "familyCard": {
          "title": "Planificación Familiar de Estatus Mixto",
          "description": "Planes de emergencia, autorización de cuidadores, preparación de documentos"
        },
        "bondCard": {
          "title": "Audiencias de Fianza",
          "description": "Elegibilidad, proceso de audiencia, qué hacer si es denegado"
        },
        "attorneyCard": {
          "title": "Encontrar y Verificar un Abogado",
          "description": "Evitar fraudes, verificar credenciales, encontrar ayuda legal gratuita"
        },
        "findDetainedCard": {
          "title": "Encontrar a una Persona Detenida",
          "description": "Use el Localizador de Detenidos de ICE, entienda los Números A, información de fianza y contactos de instalaciones"
        },
        "kyrCard": {
          "title": "Materiales Conozca Sus Derechos",
          "description": "Tarjetas rojas imprimibles, guiones para encuentros con ICE, guías de reconocimiento de órdenes judiciales"
        },
        "raidsToolkitCard": {
          "title": "Kit de Herramientas Comunitario para Redadas",
          "description": "Listas de seguridad, tarjetas de contacto de emergencia, guías de preparación por escenario"
        }
      },
      "backButton": "Volver al Centro de Inmigración"
    },
    "daca": {
      "badge": "Protección Migratoria",
      "title": "Información de DACA y TPS",
      "subtitle": "Entendiendo los programas de Acción Diferida para los Llegados en la Infancia (DACA) y Estatus de Protección Temporal (TPS), requisitos de elegibilidad y procesos de renovación.",
      "disclaimer": "Las leyes de inmigración cambian frecuentemente. Siempre verifique los requisitos actuales en USCIS.gov o con un abogado de inmigración antes de tomar acción.",
      "dacaSection": {
        "title": "DACA (Acción Diferida para los Llegados en la Infancia)",
        "whatIs": "¿Qué es DACA?",
        "whatIsText": "DACA proporciona protección temporal contra la deportación y autorización de trabajo para personas que llegaron a EE.UU. siendo niños. No proporciona un camino hacia la ciudadanía o residencia permanente legal.",
        "eligibility": "Requisitos Básicos de Elegibilidad (establecidos en 2012 — estas fechas son fijas y no avanzan con el tiempo)",
        "req1": "Tenía menos de 31 años a partir del 15 de junio de 2012 (es decir: nacido después del 15 de junio de 1981)",
        "req2": "Llegó a EE.UU. antes de los 16 años",
        "req3": "Ha residido continuamente en EE.UU. desde el 15 de junio de 2007",
        "req4": "Estaba presente en EE.UU. el 15 de junio de 2012",
        "req5": "Actualmente en la escuela, graduado, o tiene GED",
        "req6": "Sin delitos graves, delitos menores significativos, o 3+ delitos menores",
        "renewal": "Cronograma de Renovación",
        "renewalText": "DACA generalmente se concede por dos años y no se renueva automáticamente. USCIS recomienda presentar la renovación entre 120 y 150 días antes del vencimiento. Las demoras pueden dejar períodos sin protección ni autorización de empleo. Una renovación DACA pendiente no extiende automáticamente un permiso de trabajo vencido. Consulte las instrucciones actuales de USCIS y a un abogado antes del vencimiento."
      },
      "tpsSection": {
        "title": "TPS (Estatus de Protección Temporal)",
        "whatIs": "¿Qué es TPS?",
        "whatIsText": "TPS se otorga a nacionales de países designados que experimentan conflictos armados, desastres ambientales u otras condiciones extraordinarias. Proporciona estatus legal temporal y autorización de trabajo.",
        "countries": "Países Actualmente Designados",
        "countriesNote": "*Lista sujeta a cambios. Verifique las designaciones actuales en USCIS.gov",
        "benefits": "Beneficios de TPS",
        "benefit1": "Protección contra deportación mientras TPS sea válido",
        "benefit2": "Documento de Autorización de Empleo (EAD)",
        "benefit3": "Puede solicitar autorización de viaje",
        "reregistration": "Re-registro",
        "reregistrationText": "Los beneficiarios de TPS deben re-registrarse durante cada período de re-registro anunciado por USCIS. Perder fechas límite puede resultar en pérdida de estatus."
      },
      "statusLapse": {
        "title": "¿Qué Pasa Si Su Estatus Expira?",
        "dontPanic": "Qué significa la pérdida de estatus",
        "dontPanicText": "Un estatus expirado no significa deportación inmediata. Consulte con un abogado de inmigración inmediatamente para entender sus opciones.",
        "gatherDocs": "Reúna Documentos",
        "gatherDocsText": "Recopile todos sus documentos de inmigración, prueba de presencia continua y cualquier correspondencia de USCIS. Estos serán cruciales para cualquier remedio.",
        "seekHelp": "Busque Ayuda Legal",
        "seekHelpText": "Contacte a un representante acreditado o abogado de inmigración. Muchas organizaciones ofrecen consultas gratuitas o de bajo costo para beneficiarios de DACA/TPS."
      },
      "resources": "Recursos Oficiales"
    },
    "raids": {
      "badge": "Derechos en el Trabajo",
      "title": "Redadas en el Trabajo y Sus Derechos",
      "subtitle": "Conozca sus derechos durante acciones de cumplimiento de ICE en el trabajo. Entender lo que los agentes pueden y no pueden hacer le ayuda a protegerse.",
      "criticalAlert": "Si ICE está en su lugar de trabajo ahora mismo:",
      "criticalAlertText": "Mantenga la calma. Usted tiene derechos. No corra. No proporcione documentos falsos.",
      "yourRights": {
        "title": "Sus Derechos Durante una Redada en el Trabajo",
        "silent": "Derecho a Permanecer en Silencio",
        "silentText": "No tiene que responder preguntas sobre dónde nació, su estatus migratorio, o cómo entró a EE.UU.",
        "refuse": "Derecho a Rechazar Consentimiento",
        "refuseText": "Puede rechazar solicitudes voluntarias de documentos. Siguen aplicándose deberes migratorios: los no ciudadanos deben mostrar los documentos migratorios que lleven si un agente de inmigración los pide. Los adultos deben portar los documentos de registro emitidos. La verificación de empleo es un proceso distinto.",
        "attorney": "Derecho a un Abogado",
        "attorneyText": "Puede solicitar hablar con un abogado antes de responder cualquier pregunta.",
        "basis": "Derecho a Conocer la Base de Detención",
        "basisText": "Si es detenido, puede preguntar por qué y solicitar ver la orden o documentación."
      },
      "whatNotToDo": {
        "title": "Qué NO Hacer",
        "run": "No Corra ni se Esconda",
        "runText": "Correr puede usarse en su contra y podría resultar en cargos adicionales.",
        "falseDocs": "No Proporcione Documentos Falsos",
        "falseDocsText": "Usar documentos falsos es un delito federal que puede resultar en encarcelamiento e impedimentos para futuros beneficios migratorios.",
        "lie": "No Mienta Sobre su Identidad",
        "lieText": "Dar información falsa a agentes federales es un delito. Es mejor permanecer en silencio.",
        "sign": "No Firme Documentos que No Entienda",
        "signText": "Algunos formularios pueden ser acuerdos de salida voluntaria. Pida tiempo para consultar con un abogado."
      },
      "employer": {
        "title": "Obligaciones del Empleador",
        "mustProvide": "Lo Que los Empleadores Deben Proporcionar",
        "must1": "Acceso a áreas no públicas solo con orden judicial (no orden administrativa)",
        "must2": "Tiempo razonable para que los empleados consulten con abogados si están disponibles",
        "must3": "Para una inspección I-9, el empleador generalmente recibe al menos tres días hábiles de aviso para presentar los formularios. Una orden o citación puede permitir una inspección sin ese aviso.",
        "canDo": "Lo Que los Empleadores Pueden Hacer",
        "can1": "Solicitar ver la orden y verificar que esté firmada por un juez",
        "can2": "Contactar a su abogado antes de permitir acceso a áreas no públicas",
        "can3": "Documentar la redada (nombres de agentes, números de placa, acciones tomadas)",
        "can4": "Publicar información de Conozca Sus Derechos en el lugar de trabajo"
      },
      "afterRaid": {
        "title": "Después de una Redada en el Trabajo",
        "detained": "Si Fue Detenido",
        "detained1": "Memorice o escriba su Número A",
        "detained2": "Contacte a su familia para informarles su ubicación",
        "detained3": "Solicite hacer llamadas telefónicas - tiene este derecho",
        "detained4": "No firme nada sin entenderlo",
        "detained5": "Pida una audiencia de fianza si es elegible",
        "notDetained": "Si No Fue Detenido",
        "notDetained1": "Documente todo lo que presenció",
        "notDetained2": "Anote números de placa y nombres de agentes",
        "notDetained3": "Consulte con un abogado de inmigración",
        "notDetained4": "Reporte violaciones de derechos civiles a organizaciones comunitarias",
        "notDetained5": "Cree un plan de emergencia familiar"
      },
      "emergency": {
        "title": "Contactos de Emergencia",
        "subtitle": "Guarde estos números en su teléfono",
        "nilc": "Centro Nacional de Leyes de Inmigración",
        "aclu": "ACLU Derechos de Inmigrantes"
      }
    },
    "family": {
      "badge": "Protección Familiar",
      "title": "Planificación Familiar de Estatus Mixto",
      "subtitle": "Proteja a su familia planificando con anticipación. Cree planes de emergencia, designe cuidadores y organice documentos importantes.",
      "planningAlert": "Planificar con anticipación protege a su familia.",
      "planningAlertText": "Aunque nada suceda, tener un plan reduce el estrés y asegura que sus hijos estén cuidados.",
      "documents": {
        "title": "Documentos Esenciales para Preparar",
        "poa": {
          "title": "Poder Notarial",
          "description": "Designa a alguien para tomar decisiones legales y financieras en su nombre si es detenido.",
          "item1": "Poder general para asuntos financieros",
          "item2": "Poder duradero (sobrevive incapacidad)",
          "item3": "Típicamente debe ser notarizado para ser legalmente válido. Los requisitos varían según el estado."
        },
        "caregiver": {
          "title": "Autorización de Cuidador",
          "description": "Permite a una persona de confianza cuidar a sus hijos y tomar decisiones diarias.",
          "item1": "Autoriza inscripción escolar",
          "item2": "Permite consentimiento para tratamiento médico",
          "item3": "La duración y la autoridad médica dependen del estado y del formulario."
        },
        "guardianship": {
          "title": "Nominación de Tutor",
          "description": "Nombra a su tutor preferido si no puede cuidar a sus hijos a largo plazo.",
          "item1": "Los tribunales consideran pero no siempre siguen",
          "item2": "Nombre tutores de respaldo también",
          "item3": "La notarización generalmente se requiere. Verifique los requisitos de su estado.",
          "item4": "En California, también puede nominar a un tutor conjunto que comparta la custodia con usted, una opción ampliada por una ley de 2026 específicamente para padres que enfrentan detención o deportación por motivos migratorios."
        }
      },
      "emergencyPlan": {
        "title": "Creando Su Plan de Emergencia Familiar",
        "communication": {
          "title": "Plan de Comunicación",
          "step1": "Memorizar Números Clave",
          "step1Text": "Haga que los niños memoricen el número de teléfono de un adulto de confianza en caso de separación.",
          "step2": "Crear un Árbol de Contactos",
          "step2Text": "Liste 3-5 personas de confianza que pueden ser llamadas en una emergencia. Comparta esta lista con la escuela de sus hijos.",
          "step3": "Palabras Clave",
          "step3Text": "Cree una palabra clave familiar que los adultos de confianza usarán cuando recojan a los niños."
        },
        "documentPrep": {
          "title": "Preparación de Documentos",
          "step1": "Reunir Actas de Nacimiento",
          "step1Text": "Tenga copias de las actas de nacimiento de todos los miembros de la familia, incluyendo hijos ciudadanos estadounidenses.",
          "step2": "Información de Pasaportes",
          "step2Text": "Guarde copias de todos los pasaportes (del país de origen y de EE.UU. si aplica) en un lugar seguro.",
          "step3": "Registros de Inmigración",
          "step3Text": "Guarde copias de todos los documentos de inmigración, incluyendo números A para miembros de familia detenidos."
        }
      },
      "financial": {
        "title": "Consideraciones Financieras y Prácticas",
        "bank": "Acceso Bancario",
        "bankText": "Agregue a una persona de confianza a sus cuentas bancarias o configure una cuenta conjunta para que las facturas se puedan pagar si es detenido.",
        "property": "Acceso a Propiedad",
        "propertyText": "Deje una llave extra con un vecino o amigo de confianza. Documente la ubicación de artículos importantes en su hogar.",
        "medical": "Información Médica",
        "medicalText": "Mantenga una lista de medicamentos de los niños, alergias y contactos de médicos con su autorización de cuidador."
      },
      "generator": {
        "title": "Formularios de autorización de cuidadores",
        "description": "Elija su estado para acceder a formularios gubernamentales de autorización de cuidadores. Estos documentos no sustituyen una designación de tutela para la custodia a largo plazo."
      },
      "freeHelp": "Ayuda Gratuita Disponible:",
      "freeHelpText": "Muchas organizaciones de defensa de inmigrantes ofrecen asistencia gratuita con la planificación de emergencia familiar. Contacte a su organización local de ayuda legal o grupo de derechos de inmigrantes para ayuda creando estos documentos."
    },
    "documentChecklist": {
      "title": "Lista de Documentos Importantes",
      "all": "Todos",
      "progress": "Progreso",
      "privacy": "Su progreso se guarda solo en su dispositivo. No enviamos datos a nuestros servidores.",
      "storageTips": "Consejos de Almacenamiento",
      "tip1": "Haga copias digitales y guárdelas en almacenamiento seguro en la nube",
      "tip2": "Dé copias a una persona de confianza que no viva con usted",
      "tip3": "Considere una caja de seguridad bancaria para originales",
      "tip4": "Nunca lleve todos los documentos originales al mismo tiempo",
      "printBtn": "Imprimir Lista",
      "printTitle": "Lista de Documentos Importantes",
      "critical": "Crítico",
      "high": "Alto",
      "medium": "Medio"
    },
    "bond": {
      "badge": "Detención y Liberación",
      "title": "Audiencias de Fianza de Inmigración",
      "subtitle": "Entendiendo el proceso de fianza, requisitos de elegibilidad y cómo prepararse para una audiencia de fianza en la corte de inmigración.",
      "importantAlert": "No todos son elegibles para fianza. Algunas personas están sujetas a detención obligatoria. Un abogado de inmigración puede ayudar a determinar la elegibilidad.",
      "whatIsBond": {
        "title": "¿Qué es la Fianza de Inmigración?",
        "delivery": {
          "title": "Fianza de Entrega",
          "description": "Permite la liberación de detención mientras el caso de inmigración procede. La persona debe presentarse a todas las audiencias.",
          "amount": "Cantidad Típica:",
          "amountValue": "$1,500 - $25,000+",
          "setter": "Quién la Establece:",
          "setterValue": "ICE o Juez de Inmigración"
        },
        "voluntary": {
          "title": "Fianza de Salida Voluntaria",
          "description": "Permite a alguien salir de EE.UU. voluntariamente a su propio costo. La fianza se reembolsa si salen antes de la fecha límite.",
          "amount": "Cantidad Típica:",
          "amountValue": "$500 - $5,000",
          "benefit": "Beneficio:",
          "benefitValue": "Evita orden de deportación"
        }
      },
      "eligibility": {
        "title": "Elegibilidad para Fianza",
        "mayBeEligible": "Puede Ser Elegible",
        "eligible1": "Personas sin historial criminal serio",
        "eligible2": "Aquellos que no son riesgo de fuga",
        "eligible3": "Individuos con fuertes lazos comunitarios",
        "eligible4": "Personas con familiares ciudadanos estadounidenses",
        "eligible5": "Aquellos con historial de empleo estable",
        "mandatoryDetention": "Detención obligatoria bajo § 1226(c) y leyes relacionadas",
        "mandatory1": "Condenas por delitos graves agravados",
        "mandatory2": "Ciertos delitos de drogas",
        "mandatory3": "Delitos con armas de fuego",
        "mandatory4": "Cargos relacionados con terrorismo",
        "mandatory5": "La Ley Laken Riley de 2025 añade § 1226(c)(1)(E): ciertas causas de inadmisibilidad bajo § 1182(a)(6)(A), (6)(C) o (7), junto con arresto, acusación, condena o admisión legalmente suficiente por allanamiento con fines delictivos, robo, hurto, hurto en tiendas, agresión a agentes del orden o un delito que cause muerte o lesiones corporales graves. No siempre se requiere condena."
      },
      "process": {
        "title": "El Proceso de Audiencia de Fianza",
        "step1": "Solicitar una Audiencia de Fianza",
        "step1Text": "Usted o su abogado deben solicitar una audiencia de fianza ante el juez de inmigración. ICE también puede establecer una cantidad inicial de fianza que puede ser impugnada.",
        "step2": "Reunir Evidencia",
        "step2Text": "Prepare documentos que muestren lazos comunitarios: cartas de familia, prueba de empleo, contratos de arrendamiento, facturas de servicios, declaraciones de impuestos y cartas de carácter.",
        "step3": "Asistir a la Audiencia",
        "step3Text": "El juez considerará si usted es un riesgo de fuga o un peligro para la comunidad. Tener un abogado mejora significativamente los resultados.",
        "step4": "Pagar la Fianza",
        "step4Text": "Si se otorga, la fianza debe pagarse a través de ICE (no la corte). Un familiar o amigo puede pagar en su nombre. Algunas organizaciones ofrecen fondos de fianza."
      },
      "denied": {
        "title": "Si la Fianza es Denegada",
        "options": "Tiene Opciones",
        "option1": "Apelar ante la Junta de Apelaciones de Inmigración (BIA)",
        "option2": "Solicitar reconsideración si las circunstancias cambian",
        "option3": "Presentar una petición de habeas corpus en corte federal",
        "timeline": "Cronograma",
        "time1": "La apelación ante BIA debe presentarse dentro de 30 días",
        "time2": "Las decisiones de BIA pueden tomar varios meses",
        "time3": "Consulte a un abogado inmediatamente"
      },
      "resources": {
        "title": "Recursos de Fondos de Fianza",
        "subtitle": "¿No puede pagar la fianza? Estas organizaciones pueden ayudar:",
        "bailFund": "Red Nacional de Fondos de Fianza",
        "bailFundText": "Directorio de fondos de fianza locales que ayudan a familias a pagar fianzas de inmigración.",
        "raices": "Fondo de Fianza RAICES",
        "raicesText": "RAICES, con sede en Texas, actualmente reserva su fondo de fianzas para sus propios clientes detenidos a quienes se concede fianza. Consulte directamente sobre representación, área de servicio, elegibilidad y fondos; la ayuda no está garantizada."
      }
    },
    "attorney": {
      "badge": "Representación Legal",
      "title": "Encontrar y Verificar un Abogado de Inmigración",
      "subtitle": "Cómo encontrar ayuda legal de inmigración legítima y protegerse de estafas.",
      "scamWarning": "¡Cuidado con el Fraude de Notarios!",
      "scamWarningText": "En EE.UU., los \"notarios\" no están autorizados para dar consejo legal. Solo abogados con licencia y representantes acreditados por el DOJ pueden representarle en la corte de inmigración.",
      "whoCanHelp": {
        "title": "¿Quién Puede Ayudar Legalmente con Casos de Inmigración?",
        "attorneys": {
          "title": "Abogados con Licencia",
          "description": "Abogados con licencia de cualquier colegio de abogados estatal de EE.UU. pueden representarle en asuntos de inmigración, incluso si tienen licencia en un estado diferente.",
          "item1": "Pueden representarle en la corte",
          "item2": "Pueden presentar solicitudes ante USCIS",
          "item3": "Sujetos a reglas éticas y disciplina"
        },
        "accredited": {
          "title": "Representantes Acreditados por el DOJ",
          "description": "No-abogados que están capacitados y autorizados por el Departamento de Justicia para representar a inmigrantes. Trabajan en organizaciones reconocidas.",
          "item1": "A menudo ofrecen servicios gratuitos o de bajo costo",
          "item2": "Pueden representarle en la corte de inmigración",
          "item3": "Trabajan en organizaciones sin fines de lucro"
        }
      },
      "verify": {
        "title": "Cómo Verificar a un Abogado de Inmigración",
        "stateBar": {
          "title": "Verificar con el Colegio de Abogados",
          "description": "Cada estado tiene un sitio web del colegio de abogados donde puede verificar si un abogado tiene licencia y está en buen estado.",
          "link": "Directorio del Colegio de Abogados"
        },
        "eoir": {
          "title": "Lista de Reconocimiento de EOIR",
          "description": "El DOJ mantiene una lista de organizaciones reconocidas y representantes acreditados autorizados para proporcionar servicios de inmigración.",
          "link": "Lista EOIR"
        },
        "aila": {
          "title": "Búsqueda de Abogados AILA",
          "description": "La Asociación Americana de Abogados de Inmigración (AILA) tiene un directorio de abogados miembros que se especializan en leyes de inmigración.",
          "link": "Búsqueda de Abogados AILA"
        }
      },
      "redFlags": {
        "title": "Señales de Alerta: Signos de Fraude de Inmigración",
        "warnings": {
          "title": "Señales de Advertencia",
          "item1": "Garantiza un resultado o aprobación específica",
          "item2": "Afirma tener conexiones especiales con USCIS o jueces",
          "item3": "Le pide que firme formularios en blanco",
          "item4": "No proporciona un contrato escrito",
          "item5": "Le anima a mentir en las solicitudes",
          "item6": "Se queda con sus documentos originales",
          "item7": "Usa el título \"notario\" o \"consultor de inmigración\""
        },
        "legitimate": {
          "title": "Señales de un Abogado Legítimo",
          "item1": "Proporciona un acuerdo de honorarios por escrito",
          "item2": "Explica riesgos y posibles resultados honestamente",
          "item3": "Le da copias de todos los documentos presentados",
          "item4": "Devuelve sus documentos originales",
          "item5": "Responde a sus preguntas y llamadas",
          "item6": "Es verificable a través del colegio de abogados o EOIR",
          "item7": "Le hace revisar y firmar formularios usted mismo"
        }
      },
      "freeHelp": {
        "title": "Ayuda Legal Gratuita y de Bajo Costo",
        "organizations": "Organizaciones de Ayuda Legal",
        "org1": "Servicios de inmigración de Caridades Católicas",
        "org2": "CLINIC (Red Legal de Inmigración Católica)",
        "org3": "Sociedades locales de ayuda legal",
        "org4": "Clínicas de inmigración de escuelas de derecho",
        "findingHelp": "Encontrando Ayuda",
        "find1": "Busque en ImmigrationAdvocates.org",
        "find2": "Contacte a su colegio de abogados local",
        "find3": "Pregunte a organizaciones comunitarias"
      },
      "reportFraud": {
        "title": "Reportar Fraude de Inmigración",
        "subtitle": "Si ha sido víctima de fraude de inmigración, repórtelo:",
        "ftc": "Queja FTC",
        "eoir": "Queja EOIR"
      }
    }
  },
  "courtRecords": {
    "design": {
      "viewDocket": "Ver expediente",
      "searching": "Buscando registros judiciales…",
      "fullAccess": "Resultados del archivo RECAP y de la base de datos de jurisprudencia.",
      "limitedAccess": "El acceso completo a RECAP no está disponible. Los resultados pueden ser limitados.",
      "about": "Acerca de RECAP",
      "locator": "Buscar un tribunal",
      "sources": "Fuentes de datos"
    },
    "hero": {
      "title": "Búsqueda de Registros Judiciales",
      "subtitle": "Busque registros judiciales gratuitos del Archivo RECAP y la base de datos de jurisprudencia"
    },
    "freeFirstAlert": {
      "title": "Política de Gratuidad Primero:",
      "text1": "Buscamos primero en el Archivo RECAP gratuito. Si un documento no está disponible gratuitamente, le mostraremos dónde encontrarlo en PACER (que cobra tarifas). Instale la",
      "linkText": "extensión de navegador RECAP",
      "text2": "para guardar automáticamente sus compras de PACER en el archivo gratuito."
    },
    "searchParams": {
      "title": "Parámetros de Búsqueda",
      "description": "Ingrese al menos un criterio de búsqueda a continuación",
      "searchTerm": "Término de Búsqueda",
      "searchTermPlaceholder": "Palabras clave, nombres de partes...",
      "caseName": "Nombre del Caso",
      "caseNamePlaceholder": "Smith v. Jones",
      "docketNumber": "Número de Expediente",
      "docketNumberPlaceholder": "1:20-cv-12345",
      "searchButton": "Buscar Registros Judiciales",
      "semanticSearchLabel": "Búsqueda Semántica con IA",
      "semanticSearchNew": "NUEVO",
      "semanticSearchOnDesc": "Usando lenguaje natural para encontrar casos por significado e intención",
      "semanticSearchOffDesc": "Usando coincidencia de palabras clave para buscar nombres de casos y números de expediente",
      "semanticSearchPlaceholder": "Describa lo que está buscando..."
    },
    "results": {
      "title": "Resultados de Búsqueda",
      "totalResults": "{{count}} resultados totales",
      "noResults": "No se encontraron resultados",
      "searchFailed": "La búsqueda falló. Por favor intente de nuevo o refine sus criterios de búsqueda.",
      "recapSection": "Archivo RECAP - Presentaciones de Cortes Federales ({{count}})",
      "opinionsSection": "Opiniones de Jurisprudencia ({{count}})",
      "filed": "Presentado: {{date}}",
      "decided": "Decidido: {{date}}",
      "free": "GRATIS",
      "viewOnPacer": "Ver en PACER",
      "viewOpinion": "Ver Opinión",
      "downloadFree": "Descargar PDF Gratis",
      "natureOfSuit": "Naturaleza del Caso:",
      "assignedTo": "Asignado a:",
      "referredTo": "Referido a:",
      "dateTerminated": "Fecha de Terminación:",
      "citedBy": "Citado por {{count}} casos",
      "citations": "Citas:",
      "status": "Estado:",
      "precedentialStatus": "Tipo de Decisión:"
    },
    "partialFailure": {
      "title": "Fallo Parcial de Búsqueda:",
      "text": "Algunos servicios de búsqueda no están disponibles.",
      "recapFailed": "La búsqueda de expedientes RECAP falló.",
      "opinionsFailed": "La búsqueda de opiniones de jurisprudencia falló.",
      "incomplete": "Los resultados mostrados pueden estar incompletos."
    }
  },
  "statutes": {
    "feedback": {
      "emptyTitle": "No se devolvieron estatutos.",
      "emptyHint": "Pruebe otro término o borre la búsqueda. La falta de coincidencias aquí no significa que no exista una ley pertinente.",
      "clear": "Borrar búsqueda",
      "searching": "Buscando estatutos…",
      "results_one": "{{count}} estatuto encontrado",
      "results_other": "{{count}} estatutos encontrados",
      "source": "Fuente",
      "selectState": "Seleccione un estado",
      "chooseState": "Seleccione un estado para ver los estatutos disponibles.",
      "citationLabel": "Cita del estatuto",
      "lookUp": "Buscar",
      "citationHint": "Ingrese una cita arriba para buscar el texto del estatuto en OpenLaws."
    },
    "reader": {
      "heading": "Leyes penales.",
      "accent": "Consulte la fuente.",
      "intro": "Busque leyes penales federales y estatales por nombre, cita o palabra clave.",
      "example": "Una cita identifica una ley",
      "title": "Título",
      "code": "Código de los Estados Unidos",
      "section": "Sección",
      "query": "Nombre de la ley, cita o palabra clave",
      "search": "Buscar",
      "federal": "Leyes federales",
      "state": "Leyes estatales",
      "lookup": "Consulta directa",
      "glossary": "Glosario jurídico",
      "counsel": "Derecho a un abogado",
      "sources": "Nuestras fuentes",
      "official": "Fuente oficial",
      "summary": "Resumen",
      "penalties": "Sanciones",
      "untitled": "Ley sin título",
      "related": "Páginas relacionadas"
    },
    "liveText": {
      "readLaw": "Leer la ley",
      "hideStatuteText": "Ocultar texto del estatuto",
      "fetching": "Obteniendo el estatuto de OpenLaws...",
      "viewOnOpenLaws": "Ver en OpenLaws",
      "source": "Fuente: OpenLaws · Texto del estatuto en vivo",
      "unavailable": "El texto completo del estatuto no está disponible para esta cita ({{citation}}). Consulte a su abogado para conocer el texto exacto del estatuto."
    },
    "errors": {
      "loadFailed": "La búsqueda de estatutos no está disponible temporalmente. Inténtelo de nuevo más tarde.",
      "retry": "Intentar de nuevo",
      "citationFailed": "El proveedor del texto oficial no está disponible temporalmente. Vuelva a intentar la consulta de citas más tarde.",
      "invalidCitation": "No se reconoce ese formato de cita. Pruebe un formato estándar y vuelva a buscar.",
      "citationNotFound": "No se encontró ningún estatuto para \"{{citation}}\". Intente ajustar el formato de la cita o compruebe que sea correcto."
    }
  },
  "recapExtensions": {
    "hero": {
      "title": "Extensiones de Navegador RECAP",
      "subtitle": "Herramientas gratuitas de navegador para hacer los registros judiciales más accesibles y económicos"
    },
    "disclaimer": {
      "title": "Aviso de Herramienta de Terceros",
      "important": "Importante:",
      "text": "Las extensiones de navegador RECAP son desarrolladas y mantenidas por Free Law Project, una organización sin fines de lucro independiente. Si bien proporcionamos estos enlaces para su conveniencia, tenga en cuenta:",
      "items": {
        "security": "No somos responsables de la seguridad, funcionalidad o prácticas de privacidad de las extensiones RECAP",
        "risk": "La instalación y el uso de estas extensiones es bajo su propio riesgo",
        "availability": "No garantizamos la disponibilidad o el rendimiento de estas herramientas de terceros",
        "review": "Por favor revise los términos de servicio y la política de privacidad de Free Law Project antes de instalar"
      },
      "acknowledge": "Al hacer clic en los enlaces a continuación, usted reconoce que está saliendo de nuestro sitio y accediendo a un servicio de terceros."
    },
    "whatIsRecap": {
      "title": "¿Qué es RECAP?",
      "subtitle": "RECAP invierte PACER (¡es PACER escrito al revés!)",
      "description1": "RECAP es un conjunto de extensiones de navegador que hace que los registros de tribunales federales sean gratuitos y accesibles. Cuando usa PACER (el sistema de registros judiciales federales que cobra por página), RECAP guarda automáticamente sus compras en un archivo público y gratuito. Cualquier persona con RECAP instalado puede acceder a esos documentos de forma gratuita.",
      "description2": "Con decenas de miles de usuarios contribuyendo, el Archivo RECAP ahora contiene millones de documentos de tribunales federales que de otro modo costarían dinero para acceder. Es una solución colaborativa para hacer la justicia más accesible.",
      "developedBy": "Desarrollado por Free Law Project",
      "nonprofitDesc": "RECAP es mantenido por Free Law Project, una organización sin fines de lucro 501(c)(3) dedicada a hacer los materiales legales más accesibles a través de la tecnología, los datos y la promoción."
    },
    "benefits": {
      "title": "¿Por Qué Usar RECAP?",
      "saveMoney": "Ahorre Dinero",
      "saveMoneyDesc": "Acceda a documentos que otros ya compraron, reduciendo sus costos de PACER",
      "helpCommunity": "Ayude a la Comunidad",
      "helpCommunityDesc": "Cada documento que compra en PACER se guarda automáticamente en el archivo gratuito",
      "instantAccess": "Acceso Instantáneo",
      "instantAccessDesc": "Vea qué documentos son gratuitos directamente en PACER antes de comprar",
      "openSource": "Código Abierto y Enfocado en Privacidad",
      "openSourceDesc": "Mantenido por Free Law Project, una organización sin fines de lucro dedicada a la transparencia legal"
    },
    "howItWorks": {
      "title": "Cómo Funciona",
      "step1": "Instale la extensión RECAP para su navegador",
      "step2": "Cuando busque en PACER, los documentos gratuitos de RECAP se destacan",
      "step3": "Si compra un documento en PACER, RECAP lo guarda automáticamente en el archivo",
      "step4": "Otros usuarios de RECAP pueden acceder a ese documento de forma gratuita"
    },
    "install": {
      "title": "Instalar RECAP",
      "subtitle": "Elija su navegador para instalar la extensión",
      "installFor": "Instalar para {{browser}}",
      "chromeDesc": "Chrome Web Store",
      "edgeDesc": "Vía Chrome Web Store",
      "firefoxDesc": "Complementos de Firefox",
      "safariDesc": "Mac App Store",
      "afterInstalling": "Después de instalar:",
      "afterInstallingDesc": "La extensión funciona automáticamente en segundo plano. Simplemente use PACER normalmente, y RECAP le mostrará qué documentos son gratuitos y guardará sus compras en el archivo."
    },
    "learnMore": {
      "title": "Más Información",
      "officialWebsite": "Sitio Web Oficial de RECAP",
      "browseArchive": "Explorar Archivo RECAP",
      "aboutFreeLaw": "Sobre Free Law Project",
      "searchArchive": "Buscar en el Archivo RECAP"
    }
  },
  "legalGlossary": {
    "reader": {
      "heading": "Lenguaje jurídico.",
      "accent": "Explicaciones sencillas.",
      "intro": "Busque un término que haya visto en un documento judicial, escuchado en una conversación o leído en una guía. Puede buscar por su nombre o por un sinónimo.",
      "search": "Buscar un término jurídico",
      "topic": "Tema",
      "allTopics": "Todos los temas",
      "all": "Todas",
      "guide": "Consultar la guía relacionada",
      "related": "Recursos relacionados",
      "rights": "Conozca sus derechos",
      "resources": "Todos los recursos",
      "guidance": "Orientación sobre su caso"
    },
    "hero": {
      "title": "Glosario Legal",
      "subtitle": "Comprendiendo términos y conceptos legales para ayudarle a navegar el sistema de justicia penal"
    },
    "navigation": {
      "backToHome": "Volver al Inicio",
      "termsCount": "{{count}} de {{total}} términos"
    },
    "search": {
      "placeholder": "Buscar términos legales, definiciones o palabras clave...",
      "browseByLetter": "Navegar por Letra:",
      "filterByCategory": "Filtrar por Categoría:",
      "clearFilters": "Limpiar Todos los Filtros"
    },
    "terms": {
      "title": "Términos y Definiciones Legales",
      "relatedTerms": "Términos Relacionados:",
      "commonUsage": "Uso Común:",
      "examples": "Ejemplos:",
      "legalContext": "Contexto Legal:",
      "aliases": "También conocido como:",
      "categories": "Categorías:"
    },
    "results": {
      "noResults": "No se encontraron términos",
      "tryDifferentSearch": "Intente un término de búsqueda diferente o borre los filtros"
    }
  },
  "process": {
    "hero": {
      "title": "Cronología del Proceso de Justicia Penal",
      "subtitle": "Guía paso a paso a través del arresto, acusación formal, juicio y procedimientos de sentencia"
    },
    "crossLinks": {
      "timeline": "Guía interactiva — seleccione su etapa para ver derechos y consejos",
      "quickRef": "Tarjetas imprimibles con sus derechos en cada etapa"
    },
    "alert": {
      "important": "Importante:",
      "text": "La cronología exacta y los procedimientos pueden variar significativamente según la jurisdicción y la complejidad del caso. Siempre consulte con un abogado calificado para orientación específica a su situación."
    },
    "steps": {
      "yourRights": "Sus Derechos en Esta Etapa:",
      "whatToExpect": "Qué Esperar:",
      "step1": {
        "title": "Arresto",
        "description": "Las fuerzas del orden lo toman bajo custodia basándose en causa probable o una orden judicial.",
        "timeframe": "Inmediato",
        "rights": [
          "Derecho a permanecer en silencio",
          "Derecho a un abogado",
          reviewedRightsCopy.phoneShort,
          "Derecho a ser informado de los cargos"
        ]
      },
      "step2": {
        "title": "Registro",
        "description": "Procesamiento en la estación de policía incluyendo huellas dactilares, fotos e información personal.",
        "timeframe": "1-3 horas",
        "rights": [
          "Derecho a atención médica si es necesario",
          "Derecho a contactar a un abogado o familia",
          "Derecho a trato humano"
        ]
      },
      "step3": {
        "title": "Comparecencia Inicial/Acusación Formal",
        "description": "Primera comparecencia en corte donde se leen formalmente los cargos y usted se declara.",
        "timeframe": "24-72 horas",
        "rights": [
          "Derecho a ser informado de los cargos",
          "Derecho a tener un abogado presente",
          "Derecho a solicitar un defensor público",
          "Derecho a fianza razonable"
        ]
      },
      "step4": {
        "title": "Audiencia Preliminar",
        "description": "La corte determina si hay causa probable para creer que usted cometió el crimen.",
        "timeframe": "1-2 semanas",
        "rights": [
          "Derecho a impugnar evidencia",
          "Derecho a interrogar testigos",
          "Derecho a representación legal"
        ]
      },
      "step5": {
        "title": "Descubrimiento",
        "description": "Ambas partes intercambian evidencia, listas de testigos y otra información del caso.",
        "timeframe": "Semanas a meses",
        "rights": [
          "Derecho a ver la evidencia de la fiscalía",
          "Derecho a presentar evidencia de defensa",
          "Derecho a testigos expertos"
        ]
      },
      "step6": {
        "title": "Juicio",
        "description": "Presentación formal de evidencia ante un juez o jurado para determinar culpabilidad o inocencia.",
        "timeframe": "Varía",
        "rights": [
          "Derecho a juicio por jurado",
          "Derecho a confrontar testigos",
          "Derecho a permanecer en silencio",
          "Derecho a presentar defensa"
        ]
      },
      "step7": {
        "title": "Sentencia",
        "description": "Si es condenado, la corte determina el castigo apropiado.",
        "timeframe": "2-6 semanas después del juicio",
        "rights": [
          "Derecho a hablar en la sentencia",
          "Derecho a apelar",
          "Derecho a castigo justo y proporcional"
        ]
      }
    },
    "additionalInfo": {
      "title": "Notas Importantes",
      "pleaBargains": {
        "title": "Acuerdos de Culpabilidad",
        "text": "La mayoría de los casos penales se resuelven mediante acuerdos de culpabilidad en lugar de ir a juicio — aproximadamente el 97% en tribunales federales y un estimado del 94–97% en tribunales estatales. Esto sucede durante la fase de descubrimiento cuando los fiscales y abogados defensores negocian cargos reducidos o sentencias a cambio de una declaración de culpabilidad. (Fuente: Comisión de Sentencias de EE.UU., Libro Fuente 2024; BJS, Acusados por Delitos Graves en Grandes Condados Urbanos, 2009)"
      },
      "speedyTrial": {
        "title": "Derechos a Juicio Rápido",
        "text": "La Sexta Enmienda garantiza su derecho a un juicio rápido. Los casos federales típicamente deben comenzar dentro de 70 días de la acusación formal o primera comparecencia. Los requisitos estatales varían, a menudo oscilando entre 60 y 180 días."
      },
      "publicDefender": {
        "title": "Obtener un Defensor Público",
        "text": "Si no puede pagar un abogado, tiene el derecho constitucional a uno. Los defensores públicos son asignados en su comparecencia inicial. Es posible que deba completar una declaración jurada financiera para probar elegibilidad."
      },
      "bondBail": {
        "title": "Fianza y Libertad Bajo Fianza",
        "text": "La fianza es el dinero pagado a la corte para asegurar que regrese para el juicio. Si no puede pagar la fianza, puede permanecer bajo custodia o solicitar una audiencia de fianza. Algunas jurisdicciones ofrecen liberación bajo palabra (ROR) para acusados de bajo riesgo."
      }
    },
    "guides": {
      "title": "Entendiendo Procesos Legales Clave",
      "subtitle": "Aprenda sobre decisiones importantes que puede enfrentar durante su caso. Haga clic en cada sección para expandir y aprender más.",
      "bail": {
        "title": "Fianza en Efectivo",
        "intro": "La fianza es dinero que el tribunal retiene para asegurar que usted regrese a sus citas en la corte. Esto es lo que necesita saber como acusado. Nota: la ley de fianza está cambiando rápidamente en los Estados Unidos. Algunos estados han eliminado o restringido la fianza en efectivo; otros han ampliado el poder de detener a los acusados sin fianza. La información a continuación refleja principios generales — pregunte a su abogado qué aplica en su jurisdicción. (Fuentes: Pretrial Justice Institute; Arnold Foundation Pretrial Research, 2013; Ley de Reforma de Fianza de 1984, 18 U.S.C. § 3142)",
        "whatIs": {
          "title": "¿Qué es la fianza?",
          "description": "La fianza es una forma de salir de la cárcel mientras espera que termine su caso. Usted paga dinero (o alguien paga por usted), y el tribunal lo retiene hasta que termine su caso.",
          "points": [
            "La fianza no es una multa ni un castigo - es como un depósito",
            "Si asiste a todas sus fechas de corte, recupera el dinero (menos cualquier tarifa)",
            "El propósito es asegurar que no huya antes del juicio"
          ]
        },
        "howSet": {
          "title": "Cómo se establece el monto de la fianza",
          "description": "Un juez decide el monto de su fianza basándose en varias cosas:",
          "factors": [
            "Qué tan serios son sus cargos",
            "Su historial criminal (si lo tiene)",
            "Si tiene lazos fuertes con la comunidad (trabajo, familia, hogar)",
            "Si se le considera un riesgo de fuga",
            "Su capacidad de pago",
            "Preocupaciones de seguridad pública"
          ]
        },
        "options": {
          "title": "Sus opciones de fianza",
          "types": [
            {
              "name": "Fianza en Efectivo",
              "description": "Usted paga el monto total de la fianza al tribunal. Recupera todo cuando termina el caso (si se presentó a la corte)."
            },
            {
              "name": "Fianza con Fiador (a través de un fiador)",
              "description": "Usted paga a un fiador aproximadamente 10-15% del monto de la fianza. Ellos pagan la fianza completa. No recupera su pago - es su tarifa."
            },
            {
              "name": "Fianza con Propiedad",
              "description": "Usa propiedad (como una casa) como garantía en lugar de efectivo. Si no se presenta, el tribunal puede tomar la propiedad."
            },
            {
              "name": "Liberación Bajo Palabra (ROR)",
              "description": "Es liberado solo con una promesa de regresar - no se requiere dinero. Esto es para acusados de bajo riesgo con fuertes lazos comunitarios."
            },
            {
              "name": "Fianza no garantizada (por firma)",
              "description": "Firma una promesa de pagar una cantidad determinada si no comparece. No paga dinero por adelantado. A diferencia de la libertad bajo palabra (ROR), esta fianza tiene un importe monetario asignado. La disponibilidad y las condiciones varían según la jurisdicción."
            }
          ]
        },
        "cantAfford": {
          "title": "¿Qué pasa si no puede pagar la fianza?",
          "description": "No pierda la esperanza. Hay pasos que puede tomar:",
          "options": [
            "Pida a su abogado que solicite una audiencia de reducción de fianza",
            "Reúna evidencia de lazos comunitarios (carta de empleo, apoyo familiar, contrato de arrendamiento)",
            "Busque fondos de fianza - organizaciones sin fines de lucro que ayudan a pagar fianzas",
            "Pregunte a familiares o amigos si pueden ayudar con un fiador",
            "En algunas áreas, hay programas de servicios previos al juicio como alternativas"
          ]
        },
        "conditions": {
          "title": "Condiciones de liberación",
          "description": "Aunque pague la fianza, el juez puede establecer reglas que debe seguir mientras está fuera:",
          "examples": [
            "Presentarse con un oficial de servicios previos al juicio regularmente",
            "Permanecer en el área (no viajar sin permiso)",
            "Evitar contacto con ciertas personas (como testigos o víctimas)",
            "No alcohol ni drogas, posiblemente con pruebas",
            "Usar un monitor de tobillo",
            "Mantener o encontrar un trabajo",
            "Obedecer un toque de queda"
          ]
        },
        "missCourt": {
          "title": "¿Qué pasa si falta a la corte?",
          "description": "Faltar a una fecha de corte es serio. Esto es lo que puede pasar:",
          "consequences": [
            "El tribunal normalmente emitirá una orden de arresto si falta a una comparecencia obligatoria",
            "Perderá su dinero de fianza (o el fiador lo buscará)",
            "Podría enfrentar cargos criminales adicionales por no comparecer",
            "Será mucho más difícil obtener fianza nuevamente",
            "El juez puede verlo como menos confiable al decidir su caso"
          ]
        },
        "preventiveDetention": {
          "title": "¿Puede el juez negar la fianza por completo?",
          "description": "Sí. Un juez puede ordenar que usted permanezca detenido hasta el juicio sin opción de fianza. Esto se llama detención preventiva. Ocurre cuando el juez decide que ninguna cantidad de fianza garantizaría su regreso, o que es muy probable que huya.",
          "points": [
            "Los tribunales federales y muchos estados permiten a los jueces negar la fianza para cargos graves como delitos violentos, tráfico de drogas y ciertos delitos con armas",
            "Algunos estados han ampliado la detención preventiva en años recientes — otros la han limitado",
            "Estar detenido antes del juicio no significa que sea culpable — aún se presume legalmente su inocencia",
            "Su abogado puede solicitar una audiencia de detención para impugnar la decisión",
            "Incluso si se niega la fianza al principio, su abogado puede volver a solicitarla si sus circunstancias cambian"
          ]
        },
        "schedule": {
          "title": "¿Qué es un horario de fianza y puede cambiar?",
          "description": "Un horario de fianza es una lista establecida por el tribunal que asigna un monto estándar de fianza a cada tipo de cargo. Permite a las personas pagar la fianza rápidamente, a veces antes de ver a un juez.",
          "points": [
            "Los horarios de fianza son comunes para delitos menores y delitos graves de menor nivel",
            "El monto programado puede no reflejar su capacidad de pago o su situación personal",
            "Tiene derecho a solicitar una audiencia de fianza ante un juez, quien puede reducir, aumentar o eliminar el monto programado",
            "Los horarios de fianza están siendo impugnados en tribunales de todo el país — algunos jueces han dictaminado que son inconstitucionales si no consideran lo que el acusado puede pagar",
            "Su abogado puede solicitar una audiencia de fianza y argumentar a favor de un monto menor o liberación bajo su propia custodia"
          ]
        },
        "landscape": {
          "title": "El cambiante panorama legal de la fianza",
          "description": "La ley de fianza es una de las áreas de más rápido cambio en la justicia penal ahora mismo. Lo que es válido en un estado puede no serlo en otro, y las leyes del año pasado pueden haber cambiado.",
          "points": [
            "Varios estados han eliminado en gran medida la fianza en efectivo — los acusados son liberados según el riesgo, no según cuánto dinero tienen",
            "Otros estados han ampliado el poder de detener a los acusados sin fianza",
            "Los tribunales debaten activamente si los horarios de fianza que ignoran la capacidad de pago son constitucionales",
            "La ley federal de fianza (Ley de Reforma de Fianza de 1984) tiene sus propias reglas que difieren de la ley estatal",
            "El enfoque más seguro: pregunte a su abogado cuáles son las reglas actuales en su jurisdicción específica"
          ]
        },
        "riskAssessment": {
          "title": "Herramientas de evaluación de riesgo y qué significan para usted",
          "description": "Muchos tribunales ahora usan herramientas de software para ayudar a los jueces a decidir si liberan a un acusado. Estas herramientas se llaman instrumentos de evaluación de riesgo previo al juicio.",
          "points": [
            "Usan factores como su edad, tipo de cargo e historial criminal para predecir la probabilidad de faltar a la corte o ser arrestado nuevamente",
            "La herramienta da al juez una puntuación o recomendación — pero el juez no está obligado a seguirla",
            "Estas herramientas han sido criticadas por sesgos raciales y económicos, y su precisión es disputada",
            "Si se usa una evaluación de riesgo en su caso, pida a su abogado que explique qué dijo y si puede ser impugnada",
            "Ser catalogado como de 'alto riesgo' por una herramienta no significa que se deba negar la fianza — es uno de muchos factores"
          ]
        }
      },
      "plea": {
        "title": "Acuerdos de Culpabilidad",
        "intro": "Aproximadamente el 97–98% de las condenas penales se resuelven mediante declaraciones de culpabilidad en lugar de juicios. Entender este proceso le ayuda a tomar decisiones informadas. (Fuente: Comisión de Sentencias de EE.UU., año fiscal 2024; Informe del Grupo de Trabajo sobre Acuerdos de Culpabilidad de la ABA, 2023)",
        "whatIs": {
          "title": "¿Qué es un acuerdo de culpabilidad?",
          "description": "Un acuerdo de culpabilidad es un convenio entre usted (el acusado) y el fiscal. Usted acepta declararse culpable de un cargo, y a cambio, obtiene algo - usualmente una sentencia más leve o menos cargos.",
          "points": [
            "Es una negociación - su abogado negocia en su nombre",
            "El juez debe aprobar el acuerdo",
            "Renuncia a su derecho a un juicio cuando acepta",
            "Una vez aceptado, es muy difícil retractarse"
          ]
        },
        "types": {
          "title": "Tipos de acuerdos",
          "deals": [
            {
              "name": "Negociación de Cargos",
              "description": "Se declara culpable de un cargo menos serio. Por ejemplo, un delito grave podría reducirse a un delito menor."
            },
            {
              "name": "Negociación de Sentencia",
              "description": "Se declara culpable del cargo original, pero el fiscal recomienda una sentencia más leve al juez."
            },
            {
              "name": "Negociación de Cantidad",
              "description": "Si enfrenta múltiples cargos, algunos se retiran a cambio de declararse culpable de otros."
            },
            {
              "name": "Negociación de Hechos",
              "description": "Ciertos hechos se omiten del caso, lo que puede afectar la sentencia (menos común)."
            }
          ]
        },
        "rights": {
          "title": "Sus derechos durante las negociaciones",
          "description": "Recuerde, tiene derechos importantes en este proceso:",
          "list": [
            "SIEMPRE puede rechazar cualquier oferta - nadie puede obligarlo a aceptar",
            "Tiene derecho a ir a juicio en su lugar",
            "Debe ser informado sobre consecuencias migratorias antes de declararse (si aplica)",
            "Puede pedir tiempo para pensar sobre una oferta",
            "Siempre debe hablar con un abogado antes de decidir"
          ]
        },
        "questions": {
          "title": "Preguntas antes de aceptar",
          "description": "Antes de aceptar cualquier acuerdo, asegúrese de entender:",
          "list": [
            "¿Exactamente de qué me estoy declarando culpable?",
            "¿Cuál es la sentencia máxima que podría recibir?",
            "¿Qué sentencia está recomendando el fiscal?",
            "¿El juez está obligado a seguir la recomendación?",
            "¿Tendré antecedentes penales? ¿Se pueden borrar alguna vez?",
            "¿Cómo afectará esto mi estatus migratorio (si aplica)?",
            "¿Podré tener armas de fuego?",
            "¿Tendré que registrarme como delincuente sexual (si aplica)?",
            "¿Qué pasa si violo la libertad condicional?"
          ]
        },
        "collateral": {
          "title": "Consecuencias colaterales",
          "description": "Declararse culpable puede afectar su vida más allá de la sentencia. Estas se llaman 'consecuencias colaterales':",
          "consequences": [
            "Inmigración: Puede llevar a deportación, negación de ciudadanía, o problemas de visa",
            "Empleo: Algunos trabajos requieren verificación de antecedentes; ciertas profesiones pueden estar prohibidas",
            "Vivienda: Vivienda pública y algunos arrendadores pueden rechazarlo",
            "Educación: Puede afectar ayuda financiera o admisión a escuelas",
            "Votación: En algunos estados, los delincuentes pierden el derecho al voto",
            "Derechos de armas: Delitos graves y algunos menores impiden poseer armas",
            "Licencias profesionales: Algunas condenas impiden ser enfermero, maestro, etc.",
            "Custodia de menores: Puede considerarse en decisiones del tribunal de familia"
          ]
        },
        "decide": {
          "title": "¿Aceptar el acuerdo o ir a juicio?",
          "description": "Esta es una de las decisiones más importantes en su caso. Aquí hay factores a considerar:",
          "acceptTitle": "Considere aceptar si:",
          "acceptReasons": [
            "La evidencia en su contra es fuerte",
            "El acuerdo reduce significativamente su sentencia potencial",
            "Ir a juicio podría resultar en consecuencias mucho peores",
            "El acuerdo le permite evitar ciertos cargos con consecuencias colaterales serias",
            "Su abogado lo recomienda fuertemente"
          ],
          "trialTitle": "Considere ir a juicio si:",
          "trialReasons": [
            "Es verdaderamente inocente",
            "La evidencia en su contra es débil",
            "Sus derechos constitucionales fueron violados (registro ilegal, confesión forzada)",
            "La oferta no es mucho mejor que lo que obtendría en juicio",
            "Está dispuesto a aceptar el riesgo por una oportunidad de absolución"
          ]
        }
      }
    },
    "legalDisclaimer": {
      "title": "Aviso Legal:",
      "text": "Esta información es solo para fines educativos y no constituye asesoramiento legal. Las leyes y procedimientos varían según el estado y la jurisdicción federal. Siempre consulte con un abogado calificado para obtener asesoramiento específico a su situación."
    }
  },
  "counselDesign": {
    "label": "Derecho a un abogado",
    "heading": "El papel de un abogado.",
    "accent": "Su derecho a contar con uno.",
    "subtitle": "Comprenda cuándo se aplica el derecho a un abogado, qué abarca y por qué los interrogatorios y los procesos penales implican protecciones diferentes.",
    "explore": "Empiece por su pregunta.",
    "sectionsLabel": "Secciones de la página",
    "related": "Guías relacionadas",
    "help": "Encuentre ayuda legal.",
    "findHelp": "Defensores públicos y asistencia legal"
  },
  "standaloneGuides": {
    "bail": {
      "heading": "Fianza y",
      "subtitle": "Conozca las opciones de libertad, los costos, las condiciones y las preguntas para su abogado.",
      "support": "Apoyo con las finanzas y los costos judiciales",
      "accent": "libertad antes del juicio."
    },
    "plea": {
      "heading": "Acuerdos de culpabilidad.",
      "subtitle": "Explore lo que puede significar un acuerdo, los derechos involucrados y sus posibles efectos en su vida.",
      "support": "Información y apoyo de inmigración",
      "accent": "Comprenda lo que está considerando."
    },
    "orientation": "Comprenda la fianza y la libertad.",
    "immediate": "Costos, condiciones y fechas de corte.",
    "rules": "Cómo se aplican las reglas.",
    "agreement": "Lo que puede implicar un acuerdo.",
    "effects": "Los efectos más amplios de una decisión.",
    "context": "Acerca de esta guía.",
    "related": "Recursos relacionados",
    "help": "¿Necesita ayuda para comprender sus opciones?",
    "findHelp": "Encuentre ayuda legal",
    "sources": "Fuentes"
  },
  "caseTimeline": {
    "design": {
      "feesTitle": "Las multas y los costos judiciales se fijan al dictar la sentencia",
      "feesDescription": "Aquí se suelen ordenar multas, cuotas de libertad condicional, restitución y recargos. Muchos tribunales ofrecen exenciones de cuotas y planes de pago para quienes reúnen los requisitos.",
      "feesLink": "Aprenda a gestionar los costos judiciales",
      "reentryTitle": "¿Está planificando lo que viene después de la sentencia?",
      "reentryDescription": "El centro de recursos de reinserción abarca la recuperación de documentos de identidad, la vivienda, el empleo con antecedentes penales y los derechos de voto, con pasos concretos y recursos verificados.",
      "reentryLink": "Ir a recursos de reinserción",

      "heading": "Comprenda el proceso. Una etapa a la vez.",
      "count": "Etapa {{step}} de {{total}}",
      "previous": "Etapa anterior",
      "next": "Etapa siguiente",
      "state": "Ver las reglas de su estado (opcional)",
      "bailLink": "Cómo funciona la fianza: tipos, opciones si no puede pagar y condiciones"
    },
    "title": "Línea de Tiempo y Proceso del Caso",
    "subtitle": "Siga las etapas de un caso penal de principio a fin. Seleccione su etapa actual para ver qué esperar y cuáles son sus derechos.",
    "nextStep": "Elija su etapa actual",
    "selectStage": "Seleccione una etapa para saber qué sucede y cuáles son sus derechos",
    "yourRights": "Sus Derechos",
    "whatToKnow": "Lo Que Debe Saber",
    "viewQuickRef": "Tarjeta de Referencia Rápida",
    "disclaimer": {
      "title": "Importante:",
      "text": "Cada caso es diferente. Las etapas mostradas son una guía general para un caso penal típico. Su caso puede tener pasos adicionales o menos. Siempre consulte con su abogado sobre su situación específica.",
      "deadlines": "Las fechas y plazos pueden ser estimaciones, cambiar según la jurisdicción u orden judicial y deben verificarse con su abogado y la regla oficial vigente."
    },
    "stages": {
      "arrest": {
        "title": "Arresto",
        "timeframe": "Minutos a horas",
        "description": "Un arresto ocurre cuando la policía lo toma bajo custodia. Pueden esposarlo y llevarlo a una estación de policía. Esto puede suceder con o sin una orden judicial. Los oficiales deben tener causa probable para creer que usted cometió un delito.",
        "rights": [
          "Tiene derecho a guardar silencio",
          "Tiene derecho a un abogado",
          "No tiene que consentir a un registro",
          "Tiene derecho a saber por qué lo están arrestando"
        ],
        "tips": [
          "Mantenga la calma y no resista, incluso si el arresto parece injusto",
          "Diga claramente: 'Estoy ejerciendo mi derecho a guardar silencio'",
          "Diga: 'Quiero un abogado' — luego deje de hablar",
          "Recuerde los números de placa de los oficiales y los números de patrulla",
          "No firme nada sin un abogado presente"
        ]
      },
      "booking": {
        "title": "Registro",
        "timeframe": "1-4 horas",
        "description": "Después del arresto, lo llevan a una cárcel o estación de policía para el registro. Este es el proceso administrativo de registrar su información. Sus pertenencias personales serán tomadas y almacenadas.",
        "rights": [
          "Todavía tiene derecho a guardar silencio",
          reviewedRightsCopy.phoneShort,
          "Puede solicitar atención médica si la necesita",
          "Sus pertenencias deben ser devueltas cuando sea liberado"
        ],
        "tips": [
          "Le tomarán huellas dactilares y fotografías",
          reviewedRightsCopy.callsShort,
          "No discuta su caso con nadie en el área de detención",
          "Sea cortés con los oficiales de registro — no perjudica su caso",
          "Pregunte cuándo verá a un juez"
        ]
      },
      "firstAppearance": {
        "title": "Primera Comparecencia",
        "timeframe": "24-72 horas después del arresto",
        "description": "Su primera vez ante un juez. Los cargos se leen formalmente y el juez decide sobre la fianza. Si no puede pagar un abogado, puede solicitar un defensor público en esta etapa.",
        "rights": [
          "Derecho a ser informado de los cargos",
          "Derecho a un abogado (defensor público si no puede pagar uno)",
          "Derecho a solicitar una fianza razonable",
          "Derecho a declararse inocente"
        ],
        "tips": [
          "Hable con su abogado sobre sus opciones de declaración antes de la lectura de cargos — es una decisión crítica",
          "Solicite un defensor público si no puede pagar un abogado",
          "Vístase apropiadamente y diríjase al juez como 'Su Señoría'",
          "No discuta los hechos de su caso en audiencia pública",
          "Traiga información sobre sus vínculos con la comunidad para argumentos de fianza"
        ]
      },
      "pretrial": {
        "title": "Prejuicio",
        "timeframe": "Semanas a meses",
        "description": "El período entre su primera comparecencia y el juicio. Su abogado revisa la evidencia, presenta mociones y puede negociar con el fiscal. Las discusiones de acuerdo de culpabilidad a menudo ocurren durante esta fase.",
        "rights": [
          "Derecho a ver toda la evidencia que tiene la fiscalía (descubrimiento)",
          "Derecho a un juicio rápido",
          "Derecho a que su abogado presente mociones en su nombre",
          "Derecho a rechazar cualquier acuerdo de culpabilidad ofrecido"
        ],
        "tips": [
          "Manténgase en contacto cercano con su abogado",
          "Asista a cada fecha de audiencia — faltar lleva a una orden de arresto",
          "Siga todas las condiciones de fianza cuidadosamente",
          "No publique sobre su caso en redes sociales",
          "Aproximadamente el 97–98% de las condenas resultan de declaraciones de culpabilidad, no de juicios (USSC, 2024)"
        ]
      },
      "discovery": {
        "title": "Descubrimiento",
        "timeframe": "Parte de la fase prejuicio",
        "description": "Ambas partes intercambian evidencia. La fiscalía debe compartir toda la evidencia con su abogado defensor, incluyendo cualquier cosa que pueda ayudar a probar su inocencia (esto se llama la Regla Brady).",
        "rights": [
          "Derecho a ver toda la evidencia en su contra",
          "Derecho a evidencia que pueda probar su inocencia (material Brady)",
          "Derecho a impugnar evidencia mediante mociones",
          "Derecho a que su abogado revise todos los materiales de descubrimiento"
        ],
        "tips": [
          "Comparta toda la información con su abogado — el privilegio abogado-cliente lo protege",
          "Ayude a su abogado a identificar posibles testigos",
          "Reúna cualquier documento, mensaje o registro que apoye su caso",
          "Su abogado puede presentar mociones para suprimir evidencia obtenida ilegalmente",
          "Mantenga notas de todo lo que recuerde sobre el incidente"
        ]
      },
      "trial": {
        "title": "Juicio",
        "timeframe": "Días a semanas",
        "description": "Si su caso va a juicio, ambas partes presentan su caso ante un juez o jurado. La fiscalía debe probar su culpabilidad más allá de una duda razonable. Tiene derecho a testificar o guardar silencio.",
        "rights": [
          "Derecho a un juicio por jurado (para la mayoría de casos penales)",
          "Derecho a confrontar e interrogar testigos",
          "Derecho a presentar su propia evidencia y testigos",
          "Derecho a testificar o guardar silencio (no puede ser usado en su contra)",
          "Presunción de inocencia hasta que se pruebe la culpabilidad"
        ],
        "tips": [
          "Confíe en la estrategia de su abogado — ellos conocen el proceso",
          "Vístase profesionalmente y sea respetuoso en la corte",
          "No reaccione emocionalmente al testimonio o evidencia",
          "Su abogado decide si usted debe testificar",
          "La carga de la prueba recae sobre la fiscalía, no sobre usted"
        ]
      },
      "sentencing": {
        "title": "Sentencia",
        "timeframe": "Inmediatamente o semanas después del veredicto",
        "description": "Si es declarado culpable, el juez determina su castigo basándose en las guías de sentencia, la gravedad del delito, su historial criminal y otros factores. Tiene derecho a hablar antes de la sentencia.",
        "rights": [
          "Derecho a hablar en su sentencia (alocución)",
          "Derecho a que su abogado presente factores atenuantes",
          "Derecho a apelar la condena o sentencia",
          "Derecho a un castigo justo y proporcionado (8va Enmienda)"
        ],
        "tips": [
          "Muestre responsabilidad genuina — los jueces lo notan",
          "Destaque pasos de rehabilitación (consejería, empleo, educación)",
          "Pida a familiares o miembros de la comunidad que escriban cartas de apoyo",
          "Pregunte a su abogado sobre alternativas de sentencia (probatoria, servicio comunitario)",
          "Entienda su derecho a apelar — hay plazos"
        ]
      }
    }
  },
  "quickRef": {
    "reader": {
      "title": "Conozca sus derechos.",
      "accent": "De un vistazo.",
      "rights": "Conozca sus derechos",
      "timeline": "Etapas del proceso",
      "consequences": "Consecuencias adicionales de una condena",
      "pleaNote": "Una declaración de culpabilidad puede tener consecuencias más allá de la cárcel, incluidos efectos en la vivienda, el trabajo y la inmigración."
    },
    "title": "Tarjetas de Referencia Rápida",
    "subtitle": "Guías compactas e imprimibles para sus derechos en cada etapa. Guárdelas en su teléfono o imprimalas.",
    "printAll": "Imprimir Todas las Tarjetas",
    "tabs": {
      "police": "Encuentros Policiales",
      "court": "Etapas de la Corte",
      "all": "Todas las Tarjetas"
    },
    "disclaimer": {
      "title": "Importante:",
      "text": "Estas tarjetas proporcionan información general sobre sus derechos. Las leyes varían según el estado y la situación. Esto no es asesoramiento legal. Siempre consulte con un abogado sobre su caso específico."
    },
    "police": {
      "title": "Si la Policía lo Detiene",
      "stay": "Derechos y preguntas",
      "stay1": "Quien elija invocar el derecho a guardar silencio puede decir claramente: «Estoy invocando mi derecho a guardar silencio». El silencio por sí solo puede no ser suficiente; aún pueden existir obligaciones de identificación.",
      "stay2": "Quien elija no dar su consentimiento puede decir: «No doy mi consentimiento para un registro». Esto no impide un registro respaldado por otra base legal.",
      "stay3": "La posibilidad de retirarse depende de si el encuentro es voluntario o constituye una detención legal.",
      "stay4": "Durante un interrogatorio bajo custodia, quien elija solicitar un abogado puede decir claramente: «Quiero que haya un abogado presente antes de responder preguntas». Una referencia ambigua a un abogado puede no invocar ese derecho.",
      "doHeading": "Detalles del encuentro",
      "do1": "Durante una detención, los agentes pueden dar instrucciones sobre las manos y los movimientos.",
      "do2": "Los deberes de dar el nombre o identificarse varían según el estado y el tipo de encuentro, incluidas las paradas de tránsito.",
      "do3": "Las necesidades de idioma, audición u otra comunicación pueden afectar el encuentro.",
      "do4": "Los nombres de agentes y los números de placa y patrulla pueden ayudar a identificar a quienes estuvieron presentes.",
      "do5": "Las fechas, los lugares y las notas tomadas en ese momento pueden ayudar a un abogado a comprender lo ocurrido.",
      "dontHeading": "Consideraciones legales",
      "dont1": "La resistencia física puede generar riesgos de seguridad y acusaciones adicionales, aunque se cuestione el arresto.",
      "dont2": "La legalidad de la actuación policial puede revisarse después mediante procedimientos legales o de queja.",
      "dont3": "La legalidad de un registro depende de su fundamento y circunstancias, no solo del consentimiento.",
      "dont4": "Las declaraciones a la policía pueden convertirse en pruebas. Las decisiones sobre responder requieren asesoramiento específico.",
      "dont5": "Los documentos pueden contener renuncias, admisiones o condiciones con consecuencias legales.",
      "ifArrested": "Si lo Arrestan",
      "arrested1": "Durante un interrogatorio bajo custodia, una solicitud clara de un abogado puede exigir que el interrogatorio se detenga según las reglas aplicables.",
      "arrested2": reviewedRightsCopy.phoneShort,
      "arrested3": "Las conversaciones con otras personas sobre un caso pueden no ser confidenciales y convertirse en pruebas.",
      "arrested4": reviewedRightsCopy.timingShort
    },
    "arraignment": {
      "title": "Lectura de Cargos",
      "expect": "Qué Esperar",
      "expect1": "El juez lee los cargos en su contra",
      "expect2": "Presenta una declaración; las opciones varían según la jurisdicción",
      "expect3": "Se puede establecer o modificar el monto de la fianza",
      "expect4": "El tribunal considera las solicitudes de un abogado designado según las reglas de elegibilidad aplicables.",
      "say": "Temas habituales en el tribunal",
      "say1": reviewedRightsCopy.pleaShort,
      "say2": "Las solicitudes de un abogado designado pueden incluir preguntas sobre la elegibilidad económica.",
      "say3": "El juez puede preguntar si se entienden el cargo y el proceso de la audiencia.",
      "dontSay": "No Diga",
      "dontSay1": "No discuta los hechos de su caso en audiencia abierta",
      "dontSay2": "No se declare culpable sin hablar primero con un abogado",
      "dontSay3": "No discuta con el juez o fiscal",
      "rights": "Sus Derechos",
      "right1": "Derecho a un abogado y, cuando corresponda legalmente, a uno designado",
      "right2": "Derecho a conocer los cargos en su contra",
      "right3": "Derecho a una fianza razonable",
      "right4": "Derecho a un juicio rápido"
    },
    "bail": {
      "title": "Audiencia de Fianza",
      "expect": "Qué Esperar",
      "expect1": "El juez decide si otorga fianza y cuánto",
      "expect2": "Factores: gravedad del cargo, riesgo de fuga, vínculos comunitarios, historial criminal",
      "expect3": "Usted o su abogado pueden argumentar por una fianza más baja o liberación",
      "expect4": "Se pueden establecer condiciones de liberación (toque de queda, órdenes de no contacto, etc.)",
      "say": "Lo que suelen considerar los tribunales",
      "say1": "Enfatice vínculos comunitarios: familia, trabajo, tiempo de residencia",
      "say2": "Mencione que cumplirá con todas las fechas de audiencia",
      "say3": "Ofrezca alternativas si la fianza es muy alta (tobillera electrónica, reportes)",
      "dontSay": "No Diga",
      "dontSay1": "No discuta los detalles de su caso",
      "dontSay2": "No haga promesas que no puede cumplir",
      "dontSay3": "No muestre frustración o enojo hacia la corte",
      "rights": "Sus Derechos",
      "right1": "Protección contra una fianza excesiva; la libertad no está garantizada",
      "right2": "Procedimientos aplicables a una audiencia sobre la libertad",
      "right3": "Procedimientos disponibles para solicitar la revisión de una decisión sobre fianza"
    },
    "pretrial": {
      "title": "Prejuicio / Descubrimiento",
      "expect": "Qué Esperar",
      "expect1": "Ambas partes intercambian evidencia (proceso de descubrimiento)",
      "expect2": "Su abogado puede presentar mociones para suprimir evidencia o desestimar cargos",
      "expect3": "Las negociaciones de acuerdo de culpabilidad a menudo ocurren durante esta fase",
      "expect4": "Esta fase puede tomar semanas a meses",
      "say": "Temas habituales antes del juicio",
      "do1": "La comunicación con el abogado abarca fechas de audiencias, pruebas y decisiones específicas del caso.",
      "do2": "Faltar a una audiencia puede dar lugar a una orden de arresto o a la pérdida de la fianza, según las reglas aplicables y la decisión judicial.",
      "do3": "Una presunta infracción de las condiciones de libertad puede dar lugar a una audiencia, cambios de condiciones o revocación; importan el proceso y las determinaciones.",
      "do4": "Reúna cualquier evidencia o testigos que ayuden a su caso",
      "dontSay": "No Haga",
      "dont1": "No discuta su caso en redes sociales o con otros",
      "dont2": "No contacte testigos o víctimas directamente",
      "dont3": "No acepte un acuerdo de culpabilidad sin entender completamente las consecuencias",
      "rights": "Sus Derechos",
      "right1": "Derecho a ver toda la evidencia en su contra (Regla Brady)",
      "right2": "Derecho a un juicio rápido",
      "right3": "Derecho a presentar su propia evidencia y testigos"
    },
    "plea": {
      "title": "Audiencia de Declaración",
      "expect": "Qué Esperar",
      "expect1": "El juez pregunta si entiende la declaración y sus consecuencias",
      "expect2": "Debe confirmar que la declaración es voluntaria y no fue coaccionada",
      "expect3": "El juez explica la sentencia máxima posible",
      "expect4": "La sentencia puede ocurrir inmediatamente o programarse para después",
      "say": "Cómo suele desarrollarse la audiencia",
      "say1": "\"Sí, entiendo\" — cuando el juez explica los términos de la declaración",
      "say2": "\"Sí, esta es mi decisión voluntaria\" — confirme que no fue forzado",
      "say3": "Pida a su abogado que le explique cualquier cosa que no entienda",
      "dontSay": "No Diga",
      "dontSay1": "No diga \"No lo hice\" mientras se declara culpable — el juez puede rechazar la declaración",
      "dontSay2": "No acepte una declaración si no entiende las consecuencias colaterales (inmigración, vivienda, empleo)",
      "dontSay3": "No se apresure — puede pedir más tiempo para decidir",
      "rights": "Sus Derechos",
      "right1": "Derecho a retirar una declaración de culpabilidad en ciertas circunstancias",
      "right2": "Derecho a conocer las consecuencias completas antes de declarar",
      "right3": "Derecho a rechazar cualquier acuerdo de culpabilidad e ir a juicio"
    },
    "sentencing": {
      "title": "Sentencia",
      "expect": "Qué Esperar",
      "expect1": "El juez considera las guías de sentencia, declaraciones de impacto de la víctima y su historial",
      "expect2": "Su abogado puede presentar factores atenuantes (primer delito, empleo, responsabilidades familiares)",
      "expect3": "Resultados posibles: multas, probatoria, servicio comunitario, encarcelamiento o combinación",
      "expect4": "Puede tener la oportunidad de dirigirse a la corte",
      "say": "Lo que suelen valorar los tribunales",
      "say1": "Exprese arrepentimiento genuino si ha sido declarado culpable",
      "say2": "Mencione pasos de rehabilitación que ha tomado (consejería, clases, empleo)",
      "say3": "Describa sus responsabilidades (hijos, familia, comunidad)",
      "dontSay": "No Diga",
      "dontSay1": "No culpe a la víctima ni minimice el delito",
      "dontSay2": "No discuta con las preguntas del juez",
      "dontSay3": "No ponga excusas — asuma responsabilidad cuando sea apropiado",
      "rights": "Sus Derechos",
      "right1": "Derecho a hablar en su sentencia (alocución)",
      "right2": "Derecho a apelar la sentencia",
      "right3": "Derecho a un castigo justo y proporcionado (8va Enmienda)",
      "right4": "Derecho a que su abogado esté presente"
    }
  },
  "diversionPrograms": {
    "directory": {
      "lookupUnavailable": "Consulta de código postal no disponible",
      "lookupHelp": "No pudimos identificar el estado de este código postal. Inténtelo de nuevo, o borre el código postal y elija un estado. Esto no significa que no haya programas en su área.",
      "retry": "Reintentar consulta del código postal",
      "title": "Explore los programas alternativos.",
      "accent": "Conozca sus opciones.",
      "intro": "Busque programas alternativos al proceso penal o a la sentencia por ubicación y tipo de programa. Revise los detalles con su abogado para saber qué podría aplicarse a su caso.",
      "location": "Ciudad, condado, estado o código postal",
      "details": "Requisitos y datos de contacto",
      "notice": "La disponibilidad, los criterios de elegibilidad, los requisitos y los resultados varían. Confirme los detalles actuales con su abogado y con el programa antes de tomar una decisión.",
      "related": "Páginas relacionadas"
    },
    "hero": {
      "title": "Programas de Desviación",
      "subtitle": "Encuentre programas alternativos para evitar condenas y obtener la ayuda que necesita"
    },
    "navigation": {
      "backToHome": "Volver al Inicio",
      "programsCount": "{{count}} de {{total}} programas",
      "totalPrograms": "{{total}} programas disponibles"
    },
    "search": {
      "placeholder": "Ingrese su código postal, condado o ciudad...",
      "filterByState": "Filtrar por Estado:",
      "allStates": "Todos los estados",
      "federalPrograms": "Programas Federales",
      "filterByProgramType": "Filtrar por Tipo de Programa:",
      "allProgramTypes": "Todos los tipos de programas",
      "clearAllFilters": "Limpiar Todos los Filtros",
      "searching": "Buscando programas cerca de usted..."
    },
    "initialState": {
      "title": "Buscar Programas de Desviación",
      "description": "Ingrese su ciudad, condado o estado arriba para encontrar programas de desviación en su área.",
      "programCount": "Tenemos {{count}} programas en múltiples estados listos para ayudar."
    },
    "expandedSearch": {
      "message": "Mostrando los {{count}} programas en {{state}} para el código postal {{zipCode}}. Es posible que estos programas estén disponibles para usted o acepten referencias de su área."
    },
    "infoBanner": {
      "title": "¿Qué son los Programas de Desviación?",
      "description": "Los programas de desviación permiten a los acusados elegibles evitar el proceso penal tradicional completando tratamiento, servicio comunitario u otros requisitos. La finalización exitosa a menudo resulta en cargos desestimados o penas reducidas.",
      "disclaimer": "Este directorio enumera programas y sus criterios de elegibilidad tal como los reportan los propios programas. La disponibilidad y los términos varían según la jurisdicción. Si un programa específico es apropiado para su situación es una decisión para usted y su abogado. Esta página no forma una relación abogado-cliente."
    },
    "programCard": {
      "location": "Ubicación",
      "county": "Condado",
      "moreLocations": "+{{count}} más",
      "programTypes": "Tipos de Programas",
      "eligibility": "Elegibilidad",
      "contactInformation": "Información de Contacto",
      "visitWebsite": "Visitar Sitio Web"
    },
    "emptyState": {
      "title": "No se encontraron programas en esta área",
      "description": "Tenemos programas listados para los 50 estados y DC, pero la cobertura de áreas metropolitanas locales puede ser limitada en algunas regiones. Intente buscar por nombre de estado o use el Directorio Nacional de la NDAA a continuación para una búsqueda local más detallada.",
      "clearFilters": "Limpiar Filtros",
      "ndaaLink": "Buscar en el Directorio Nacional NDAA"
    },
    "quickNav": {
      "legalGuidanceTitle": "¿Necesita Orientación Legal?",
      "legalGuidanceDesc": "Obtenga asesoramiento legal personalizado para sus cargos y situación específicos.",
      "legalGuidanceButton": "Obtener Orientación Legal",
      "recordClearingTitle": "Aprenda sobre Limpieza de Antecedentes",
      "recordClearingDesc": "Verifique si es elegible para eliminar o sellar su registro penal.",
      "recordClearingButton": "Verificar Elegibilidad"
    }
  },
  "recordExpungement": {
    "hero": {
      "title": "Eliminación de Antecedentes Penales",
      "subtitle": "Verifique si es elegible para limpiar su registro penal y comenzar de nuevo"
    },
    "navigation": {
      "backToHome": "Volver al Inicio"
    },
    "infoBanner": {
      "title": "¿Qué es la Eliminación de Antecedentes?",
      "description": "La eliminación de antecedentes remueve o sella los registros penales de la vista pública, ayudándole a avanzar sin la carga de condenas pasadas que afecten el empleo, vivienda u otras oportunidades.",
      "stateNote": "Cada estado tiene diferentes reglas, períodos de espera y requisitos de elegibilidad."
    },
    "eligibilityForm": {
      "title": "Verifique su Elegibilidad",
      "stateQuestion": "¿En qué estado fue su condena?",
      "statePlaceholder": "Seleccione su estado...",
      "federalCourt": "Corte Federal",
      "offenseTypeQuestion": "¿Qué tipo de delito fue?",
      "misdemeanor": "Delito Menor",
      "felony": "Delito Grave",
      "completionDateQuestion": "¿Cuándo completó su sentencia/libertad condicional?",
      "offenseCategoryQuestion": "¿Qué tipo de delito fue? (ej., posesión de drogas, DUI, robo, asalto)",
      "offenseCategoryPlaceholder": "ej., posesión de drogas, robo, DUI, asalto",
      "multipleConvictions": "Tengo múltiples condenas en mi registro",
      "checkEligibility": "Verificar Elegibilidad",
      "reset": "Restablecer"
    },
    "eligibilityResult": {
      "likelyEligible": "Probablemente Elegible",
      "possiblyEligible": "Posiblemente Elegible",
      "unlikelyEligible": "Probablemente No Elegible",
      "nextSteps": "Próximos Pasos",
      "stateInfo": "Información de Eliminación de {{state}}",
      "overview": "Descripción General",
      "commonExclusions": "Exclusiones Comunes",
      "moreExclusions": "+{{count}} más",
      "legalSources": "Fuentes Legales",
      "disclaimerTitle": "Importante:",
      "disclaimerText": "Esta es solo una evaluación preliminar. La elegibilidad depende de muchos factores incluyendo circunstancias específicas, reglas locales y discreción judicial. Consulte con un abogado calificado para asesoramiento legal definitivo sobre su situación."
    },
    "quickNav": {
      "legalHelpTitle": "¿Necesita Ayuda Legal?",
      "legalHelpDesc": "Obtenga orientación legal personalizada para su situación específica.",
      "legalHelpButton": "Obtener Orientación Legal",
      "diversionProgramsTitle": "Encontrar Programas de Desviación",
      "diversionProgramsDesc": "Explore programas alternativos que pueden ayudar a evitar condenas.",
      "diversionProgramsButton": "Explorar Opciones"
    }
  },
  "friendsFamily": {
    "hero": {
      "title": "Ayudando a un Amigo o Familiar Arrestado",
      "subtitle": "Pasos prácticos que puede tomar para apoyar a alguien que ha sido arrestado o detenido"
    },
    "criticalAlert": {
      "title": "Las Primeras 24 Horas Son Críticas:",
      "text": "La acción rápida puede hacer una diferencia significativa al ayudar a su ser querido. Concéntrese en recopilar información, asegurar representación legal y proporcionar apoyo."
    },
    "sectionTitle": "Plan de Acción Paso a Paso",
    "step1": {
      "title": "Averigüe Dónde Están Detenidos",
      "description": "El primer paso es localizar en qué instalación retienen a su ser querido.",
      "howToFindTitle": "Cómo Encontrarlos:",
      "howToFind1": "Llame a la estación de policía local o cárcel del condado",
      "howToFind2": "Consulte el localizador de reclusos en línea (sitio web del sheriff del condado)",
      "howToFind3": "Llame a la oficina del secretario del tribunal",
      "howToFind4": "Para arrestos federales: llame a la Oficina Federal de Prisiones",
      "infoToProvideTitle": "Información que Debe Proporcionar:",
      "infoToProvide1": "Nombre legal completo",
      "infoToProvide2": "Fecha de nacimiento",
      "infoToProvide3": "Fecha/hora aproximada del arresto",
      "infoToProvide4": "Ubicación donde fue arrestado (si se conoce)"
    },
    "step2": {
      "title": "Asegurar Representación Legal",
      "description": "Involucrar a un abogado temprano es una de las cosas más importantes que puede hacer.",
      "alertTitle": "Importante:",
      "alertText": "Si no pueden pagar un abogado, tienen derecho a un defensor público. La solicitud se hace en la primera comparecencia ante el tribunal — cuanto antes se cuente con representación legal, mejor.",
      "publicDefenderTitle": "Defensor Público",
      "publicDefenderDesc": "El tribunal asigna un defensor público sin costo para quienes califican. Dígale al juez en la primera comparecencia que no puede pagar un abogado.",
      "publicDefenderLink": "Conozca su derecho a un defensor público",
      "legalAidTitle": "Organizaciones de Asistencia Legal",
      "legalAidDesc": "Servicios legales gratuitos o de bajo costo para personas que califiquen.",
      "legalAidLink": "Encuentre organizaciones de asistencia legal cerca de usted",
      "privateAttorneyTitle": "Abogado Privado",
      "privateAttorneyDesc": "Representación contratada. Puede ser costoso pero puede ofrecer atención más personalizada.",
      "alternativeCounselTitle": "Si la oficina del defensor público no está disponible",
      "alternativeCounselText": "Cuando un defensor público tiene un conflicto de intereses o la oficina está al límite de su capacidad, el tribunal designa en su lugar a un abogado privado de un panel local. La persona sigue recibiendo representación gratuita. El proceso es el mismo.",
      "alternativeCounselCheck": "Consulte el sitio web del tribunal para ver una sección de «abogados designados» o «panel de nombramientos».",
      "alternativeCounselAsk": "Pregunte directamente al secretario del tribunal. Administra el panel y sabe quién forma parte de él.",
      "bailPreparationTitle": "Prepararse para la audiencia de fianza",
      "bailPreparationText": "La audiencia de fianza suele ocurrir entre 24 y 48 horas después del arresto. Recopilar información antes de que comience puede ayudar al abogado a argumentar a favor de la libertad. Los registros de empleo, comprobantes de vivienda, nombres de familiares en la zona y referencias de carácter son factores relevantes.",
      "bailPreparationLink": "Lista de verificación y plantillas para preparar la fianza",
      "drugCaseTitle": "Si este es un caso relacionado con drogas",
      "drugCaseText": "En casos relacionados con drogas, los tribunales suelen considerar si la persona acusada ya se inscribió en un programa de tratamiento al decidir entre el encarcelamiento y otras alternativas. Inscribirse antes de la primera comparecencia puede ser importante. El abogado puede presentar una carta del programa que confirme la inscripción.",
      "drugCaseLink": "Guía de conexión con tratamiento: cómo inscribirse y documentarlo"
    },
    "step3": {
      "title": "Recopilar Información Importante",
      "description": "Recopile detalles que ayudarán a su abogado y a prepararse para los procedimientos judiciales.",
      "keyInfoTitle": "Información Clave que Debe Documentar:",
      "keyInfo1": "Número de reserva/número de recluso",
      "keyInfo2": "Cargos presentados en su contra",
      "keyInfo3": "Fecha y hora del tribunal",
      "keyInfo4": "Monto de la fianza (si se estableció)",
      "keyInfo5": "Nombres de los oficiales que realizaron el arresto",
      "keyInfo6": "Número de caso",
      "keyInfo7": "Nombre del defensor público asignado (si corresponde)",
      "keyInfo8": "Información de contacto de testigos",
      "keyInfo9": "Qué oficina presentó los cargos (no la policía — vea abajo)",
      "prosecutorNote": "La oficina que presentó los cargos no es el departamento de policía. Busque en la parte superior de cualquier documento un nombre como 'Fiscalía del Distrito,' 'Procurador Municipal' o 'Fiscal Federal.' Esto indica en qué tribunal se lleva el caso y qué programas pueden estar disponibles — información que el abogado necesitará.",
      "prosecutorCta": "Ver glosario: Fiscal",
      "toolkitPromptTitle": "¿Listo para recopilar esta información?",
      "toolkitPromptText": "El Kit Familiar incluye un kit rellenable de información de contacto, una consulta de registros judiciales y más.",
      "toolkitPromptButton": "Abrir kit"
    },
    "step4": {
      "title": "Entender la Fianza y la Libertad Bajo Fianza",
      "description": "La fianza permite la liberación temporal de la cárcel mientras espera el juicio.",
      "bailOptionsTitle": "Opciones de Fianza:",
      "cashBailTitle": "Fianza en Efectivo:",
      "cashBailDesc": "Pague el monto completo al tribunal (se reembolsa después de que termine el caso)",
      "bailBondTitle": "Fianza con Aval:",
      "bailBondDesc": "Pague el 10-15% al fiador (no reembolsable)",
      "propertyBondTitle": "Fianza de Propiedad:",
      "propertyBondDesc": "Use propiedad como garantía",
      "rorTitle": "Liberación bajo Palabra:",
      "rorDesc": "Liberado sin pago (bajo riesgo de fuga)",
      "warningTitle": "Advertencia sobre Fiadores:",
      "warningText": "Si usa un fiador, usted es responsable si la persona no se presenta ante el tribunal. Podría perder su garantía o estar obligado a pagar el monto total de la fianza."
    },
    "step5": {
      "title": "Proporcionar Apoyo Continuo",
      "description": "Ser arrestado es estresante. Aquí le mostramos cómo puede ayudar durante el proceso.",
      "practicalHelpTitle": "Ayuda Práctica:",
      "practicalHelp1": "Asista a las audiencias judiciales para dar apoyo",
      "practicalHelp2": "Ayude a reunir referencias de carácter",
      "practicalHelp3": "Recopile registros de empleo",
      "practicalHelp4": "Asegure documentos importantes",
      "practicalHelp5": "Administre sus asuntos mientras está detenido",
      "practicalHelp6": "Deposite dinero para llamadas telefónicas/comisaría",
      "reentryLead": "Comience a planificar ahora la reinserción:",
      "reentryLink": "Identificación, vivienda, empleo y derechos de voto",
      "emotionalSupportTitle": "Apoyo Emocional:",
      "emotionalSupport1": "Manténgase en contacto a través de canales aprobados",
      "emotionalSupport2": "Escriba cartas si las visitas no son posibles",
      "emotionalSupport3": "Permanezca positivo y alentador",
      "emotionalSupport4": "No discuta detalles del caso en llamadas monitoreadas",
      "emotionalSupport5": "Ayúdelos a mantenerse conectados con la familia",
      "emotionalSupport6": "Apoye sus necesidades de salud mental"
    },
    "warnings": {
      "title": "Recordatorios Importantes",
      "jailCallsTitle": "Las llamadas desde la cárcel son grabadas:",
      "jailCallsText": reviewedRightsCopy.callsDetail,
      "interferenceTitle": "Contacto con testigos e interferencia:",
      "interferenceText": "Contactar testigos, manipular evidencia o interferir con una investigación activa puede resultar en cargos de obstrucción — tanto para usted como para su ser querido. Evite cualquier acción que pueda interpretarse como un intento de influir en el caso."
    },
    "disclaimer": {
      "title": "Descargo de Responsabilidad Legal:",
      "text": "Esta información es solo para fines educativos y no constituye asesoramiento legal. Cada situación es diferente. Consulte con un abogado calificado para orientación específica al caso de su ser querido."
    },
    "orientation": {
      "heading": "Qué puede hacer este sitio por usted ahora mismo",
      "subheading": "Está en el lugar correcto. Estas son las tres partes más útiles de este sitio para alguien en su situación.",
      "first24h": {
        "title": "Guía de las Primeras 24 Horas",
        "desc": "Un recorrido paso a paso de lo que está pasando ahora — el arresto, el fichaje, la audiencia de fianza y cómo comunicarse con su ser querido.",
        "cta": "Abrir la guía"
      },
      "lifeSupport": {
        "title": "Recursos de Apoyo para la Vida",
        "desc": "Un arresto afecta más que el caso legal. Vivienda, beneficios, empleo y cuidado familiar — encuentre ayuda práctica para cada área.",
        "cta": "Ver recursos"
      },
      "guidance": {
        "title": "Obtener Orientación Personalizada",
        "desc": "Una vez que sepa los cargos, esta herramienta crea un mapa personalizado de qué esperar y qué necesita hacer su ser querido.",
        "cta": "Obtener orientación"
      }
    },
    "followingCase": {
      "sectionTitle": "Seguimiento del Caso Después de la Lectura de Cargos",
      "sectionSubtitle": "Una vez manejada la crisis inmediata, el caso continúa durante semanas o meses. Aquí se explica cómo mantenerse informado.",
      "courtDocketTitle": "Encuentre el expediente judicial",
      "courtDocketText": "El expediente es el registro oficial de todo lo presentado en el caso: cargos, audiencias programadas, mociones y órdenes judiciales. La mayoría de los tribunales estatales tienen una herramienta de búsqueda de casos pública en su sitio web. Busque por el nombre legal completo del acusado y el condado. El expediente se actualiza a medida que ocurren los eventos.",
      "hearingDatesTitle": "Fechas de audiencias y aplazamientos",
      "hearingDatesText": "Las próximas audiencias aparecen como eventos programados en el expediente. Si una audiencia es aplazada (llamado aplazamiento), la nueva fecha aparecerá allí. Los aplazamientos son comunes. No significan que algo esté mal. Consulte el expediente con regularidad en lugar de depender de lo que se dijo en la última audiencia.",
      "federalTitle": "Casos federales",
      "federalText": "Los casos federales están en PACER (pacer.gov). Muchos documentos también están disponibles gratuitamente a través de CourtListener, que está integrado en nuestra herramienta de registros judiciales. Los números de casos federales tienen un formato distintivo; por ejemplo, 2:24-CR-00123. Si ve ese tipo de formato, el caso es federal.",
      "vineTitle": "Notificaciones sobre el estado de custodia",
      "vineText": "VINELink (vinelink.com) es un servicio gubernamental gratuito que envía notificaciones automáticas cuando cambia el estado de custodia de una persona detenida, incluyendo traslados, liberaciones programadas y liberaciones imprevistas. Regístrese en línea o por teléfono.",
      "continuanceNote": "Un aplazamiento es una postergación. Los casos suelen tener varios antes de resolverse. Es una parte normal del proceso."
    },
    "probationParole": {
      "sectionTitle": "Si su familiar está en libertad condicional o supervisión",
      "sectionSubtitle": "Un arresto durante una supervisión activa es una situación más complicada. Esto es lo que las familias necesitan saber.",
      "holdTitle": "Pagar la fianza puede no liberarlos",
      "holdText": "Una orden de supervisión es distinta a la fianza por los nuevos cargos. Aunque pague la fianza completa, una orden de libertad condicional puede mantenerlos detenidos. No se puede pagar para salir de una orden de supervisión. Pregúntele al abogado si ambas órdenes deben resolverse.",
      "facilityTitle": "Pueden estar en un lugar diferente al esperado",
      "facilityText": "Las personas en libertad condicional que son arrestadas nuevamente pueden ser trasladadas a una institución correccional estatal en lugar de quedarse en la cárcel local. Por eso el localizador del condado puede no encontrarlos. Busque también en la base de datos de reclusos del Departamento de Correcciones del estado.",
      "parallelTitle": "Ahora hay dos procesos legales separados",
      "parallelText": "El nuevo caso penal y la audiencia de revocación corren al mismo tiempo en procesos separados. Pueden estar en tribunales distintos, con diferentes plazos y posiblemente necesitar abogados diferentes. Una revocación puede resultar en que su familiar cumpla el resto de su sentencia original, incluso si los nuevos cargos se retiran.",
      "poTitle": "El oficial de supervisión ya lo sabe",
      "poText": "El oficial generalmente es notificado del arresto en pocas horas. No necesita llamar al oficial en nombre de su familiar.",
      "disclaimer": "Los resultados varían ampliamente según la jurisdicción, la naturaleza del nuevo delito, el historial de supervisión y la discreción del oficial. Obtener un abogado que entienda ambos procesos es el paso más importante."
    },
    "privacyBanner": {
      "title": "Privacidad Primero:",
      "text": "OpenDefender usa una cookie esencial y registros temporales en memoria. Consulte la Política de Privacidad."
    },
    "atRisk": {
      "sectionTitle": "Qué más puede estar en riesgo",
      "sectionSubtitle": "Una condena puede desencadenar consecuencias que van mucho más allá de la sentencia misma. Estas se llaman consecuencias colaterales — y pueden afectar el trabajo, la vivienda, los beneficios, el estatus migratorio y más de su familiar. El momento más importante para plantear estas cuestiones con un abogado es antes de cualquier decisión sobre un acuerdo de culpabilidad.",
      "employment": {
        "title": "Empleo y licencias profesionales",
        "text": "Una condena puede resultar en pérdida de empleo, fallar verificaciones de antecedentes, o la suspensión automática de una licencia profesional (enfermería, docencia, licencia de conductor comercial, contratista, etc.). Estas consecuencias pueden ocurrir incluso antes de que se complete la sentencia."
      },
      "housing": {
        "title": "Vivienda pública y subsidiada",
        "text": "Las pruebas de ciertas conductas pueden afectar una vivienda con ayuda federal. Un arresto por sí solo no demuestra la conducta. La admisión y la terminación del arrendamiento tienen reglas distintas."
      },
      "benefits": {
        "title": "Beneficios gubernamentales (SNAP, SSI, Medicaid)",
        "text": "Ciertas condenas por delitos graves de drogas afectan la elegibilidad individual para SNAP o TANF según el estado. Otros familiares pueden seguir siendo elegibles. La reclusión puede afectar SSI, SSDI y Medicaid bajo otras reglas."
      },
      "immigration": {
        "title": "Estatus migratorio",
        "text": "Incluso una condena por delito menor puede desencadenar la deportación, la denegación de la ciudadanía o la pérdida de elegibilidad para visa de no ciudadanos. Este riesgo puede aplicarse a una declaración de culpabilidad incluso antes del juicio. Un abogado de inmigración debe revisar el caso con anticipación."
      },
      "custody": {
        "title": "Custodia de menores y tribunal de familia",
        "text": "Los cargos relacionados con violencia, drogas o niños pueden desencadenar la intervención de Servicios de Protección Infantil o usarse como fundamento para modificar la custodia en el tribunal de familia. Estos procedimientos pueden correr en paralelo al caso penal con sus propios plazos."
      },
      "firearms": {
        "title": "Armas de fuego, voto y derechos civiles",
        "text": "Una condena por delito grave típicamente resulta en la pérdida del derecho a poseer armas de fuego bajo la ley federal. En muchos estados, los derechos de voto se suspenden temporalmente durante el encarcelamiento o la libertad condicional. Algunos estados restauran estos derechos automáticamente; otros requieren una solicitud por separado."
      },
      "warningStrong": "Estas consecuencias a veces se llaman \"castigos invisibles\"",
      "warningText": " — no se anuncian en el tribunal y el abogado que maneja el caso penal puede no mencionarlas a menos que se le pregunte. El mejor momento para abordarlas es antes de que se tome cualquier decisión sobre un acuerdo de culpabilidad.",
      "warningCta": "Más información en nuestra página de Consecuencias Colaterales."
    },
    "longTerm": {
      "sectionTitle": "Si su familiar lleva un tiempo bajo custodia",
      "sectionSubtitle": "Las primeras 48 horas pasan. El caso continúa durante semanas o meses. Aquí le explicamos cómo apoyar a alguien bajo custodia durante un período más largo y cómo planificar lo que viene después.",
      "contact": {
        "title": "Mantener el contacto",
        "item1": "Las llamadas telefónicas desde la cárcel son grabadas y pueden ser monitoreadas. No hable del caso, la evidencia ni nada que pueda usarse en el tribunal.",
        "item2": "El correo normalmente es leído por el personal del establecimiento. Aplique la misma precaución a las cartas escritas.",
        "item3": "Las reglas de visitas en persona varían según el establecimiento. Llame a la cárcel para conocer los horarios, las listas de visitantes aprobados y los requisitos de identificación.",
        "item4": "Mantener el contacto de manera constante es importante para la salud mental de la persona y para demostrar el apoyo familiar al tribunal."
      },
      "financial": {
        "title": "Apoyo económico durante la custodia",
        "item1": "La mayoría de los establecimientos tienen un sistema de cuenta de comisaría. Generalmente puede depositar dinero en línea, por teléfono o mediante giro postal. La persona puede usar estos fondos para llamadas, alimentos e higiene.",
        "item2": "Los costos de las llamadas desde la cárcel suelen ser elevados. Servicios como Securus e ICSolutions son proveedores comunes — puede configurar una cuenta prepagada para reducir el costo por llamada.",
        "item3": "Depositar en la cuenta de la cárcel no da acceso a cuentas externas. El parentesco no basta. Antes de administrar fondos o cambiar una dirección, compruebe la titularidad conjunta, la firma autorizada, el poder financiero o el nombramiento judicial."
      },
      "caseSupport": {
        "title": "Apoyar su caso desde el exterior",
        "item1": "Mantenga contacto con su abogado o defensor público. Ellos pueden informarle sobre las fechas del tribunal y qué documentación o referencias de carácter necesitan.",
        "item2": "Reúna referencias de carácter de empleadores, miembros de la comunidad, maestros o líderes religiosos. El tribunal puede recibir cartas escritas por personas que conocen bien a su familiar.",
        "item3": "En casos relacionados con drogas, ayudarles a inscribirse en un programa de tratamiento — incluso desde la custodia — puede influir en el resultado de la sentencia. Consulte al abogado qué programas están disponibles."
      },
      "release": {
        "title": "Planificar para la liberación",
        "item1": "Las personas que salen de custodia a menudo necesitan documentos de identidad, un lugar donde vivir y un plan de empleo de inmediato al salir. Comenzar esta planificación con anticipación es importante.",
        "item2": "Algunas condiciones de liberación (libertad condicional, reportes, programas de tratamiento) comienzan el día de la liberación. Conocer las condiciones con antelación ayuda a evitar violaciones.",
        "item3": "Nuestra página de Recursos de Reinserción cubre en detalle la restauración de documentos de identidad, la vivienda con antecedentes y los derechos laborales.",
        "linkText": "Recursos de Reinserción"
      },
      "selfCare": {
        "title": "Cuidarse a uno mismo",
        "text": "Apoyar a alguien durante un largo proceso legal es agotador y estresante. Muchas familias experimentan ansiedad, presión financiera y tensión en las relaciones durante este tiempo. Los recursos de salud mental de este sitio también son para los familiares, no solo para los acusados. Buscar apoyo no es señal de rendirse.",
        "linkText": "Recursos de Salud Mental y Tratamiento"
      }
    },
    "toolkitCta": {
      "title": "Ahora use el Kit Familiar",
      "text": "Recopile información de contacto, consulte registros judiciales y haga seguimiento de lo que requiere correo certificado, todo en un solo lugar.",
      "button": "Abrir kit"
    }
  },
  "courtLocator": {
    "design": {
      "zip": "Código postal",
      "before": "Antes de ir",
      "notice": "Un tribunal cercano podría no ser el que lleva su caso. Confirme la dirección, la sala, la fecha y la hora en su aviso judicial o directamente con el tribunal.",
      "federal": "Buscar un tribunal federal",
      "prepare": "Prepárese para su cita en el tribunal",
      "unavailable": "No se pudo realizar la búsqueda. Inténtelo de nuevo o use el buscador de tribunales federales.",
      "nearby": "Tribunales cercanos",
      "website": "Sitio web del tribunal"
    },
    "hero": {
      "title": "Encuentre un tribunal.",
      "subtitle": "Busque tribunales cercanos y sus ubicaciones por código postal."
    },
    "search": {
      "inputPlaceholder": "Ingrese código postal",
      "searchButton": "Buscar tribunales",
      "searching": "Buscando...",
      "error": "Por favor ingrese un código postal válido de 5 dígitos",
      "errorGeneral": "No se puede buscar oficinas. Por favor intente nuevamente o contacte a su tribunal local para información."
    },
    "results": {
      "title": "Resultados de Búsqueda de Tribunales",
      "foundCourts": "Se encontró {{count}} tribunal{{plural}} en su área",
      "noCourts": "No se encontraron tribunales",
      "tryDifferent": "Intente buscar con un código postal diferente"
    },
    "sections": {
      "stateTitle": "Tribunales Estatales y Locales ({{count}})",
      "stateDesc": "Tribunales organizados por condado, con tribunales del mismo condado listados primero",
      "federalTitle": "Tribunales Federales ({{count}})",
      "federalDesc": "Los tribunales federales manejan crímenes federales y casos civiles"
    },
    "courtTypes": {
      "federal": "Tribunal Federal",
      "state": "Tribunal Estatal",
      "municipal": "Tribunal Municipal",
      "traffic": "Tribunal de Tránsito",
      "bankruptcy": "Tribunal de Quiebras",
      "court": "Tribunal"
    },
    "courtCard": {
      "phone": "Teléfono",
      "hours": "Horario",
      "services": "Servicios",
      "directions": "Obtener Direcciones",
      "milesAway": "{{distance}} mi de distancia",
      "distance": "Distancia",
      "address": "Dirección",
      "county": "Condado de {{county}}",
      "miles": "mi"
    },
    "info": {
      "title": "Entendiendo Tipos de Tribunales",
      "subtitle": "Diferentes tribunales manejan diferentes tipos de casos. Esto es lo que necesita saber.",
      "federal": {
        "title": "Tribunales Federales",
        "desc": "Manejan violaciones de la ley federal, incluyendo crímenes federales, quiebras y casos que involucran agencias federales o cuestiones constitucionales.",
        "examples": "Robo bancario, tráfico de drogas entre estados, evasión de impuestos federales, violaciones migratorias"
      },
      "state": {
        "title": "Tribunales Estatales",
        "desc": "Manejan la mayoría de casos criminales y civiles, incluyendo delitos graves, delitos menores, derecho familiar y violaciones de leyes estatales.",
        "examples": "Asalto, robo, DUI, violencia doméstica, sucesiones, asuntos de tribunal familiar"
      },
      "municipal": {
        "title": "Tribunales Municipales",
        "desc": "Manejan violaciones de ordenanzas locales y delitos menores dentro de los límites de la ciudad.",
        "examples": "Quejas de ruido, violaciones de zonificación, infracciones menores de tránsito, violaciones del código de la ciudad"
      }
    },
    "faq": {
      "title": "Preguntas Frecuentes",
      "q1": "¿Cómo sé qué tribunal maneja mi caso?",
      "a1": "El tipo de cargo determina qué tribunal tiene jurisdicción. Los crímenes federales van al tribunal federal, los crímenes estatales al tribunal estatal. Revise su citación judicial o contacte al secretario del tribunal si no está seguro.",
      "q2": "¿Puedo visitar el tribunal antes de mi fecha de comparecencia?",
      "a2": "Sí, la mayoría de los tribunales están abiertos al público durante horas de oficina. Esto puede ayudarle a encontrar la sala correcta y sentirse más cómodo en su fecha de comparecencia real.",
      "q3": "¿Qué debo llevar al tribunal?",
      "a3": "Lleve su citación judicial, identificación válida, cualquier documento relevante relacionado con su caso, y papel y bolígrafo para tomar notas. Vístase profesionalmente y llegue temprano."
    },
    "courtInformation": {
      "title": "Información Importante del Tribunal",
      "courtTypesCard": {
        "title": "Tipos de Tribunales",
        "description": "Diferentes tribunales manejan diferentes tipos de casos. Los tribunales federales manejan crímenes federales, los tribunales estatales manejan la mayoría de casos penales, y los tribunales municipales manejan violaciones locales."
      },
      "courtHoursCard": {
        "title": "Horarios del Tribunal",
        "description": "La mayoría de los tribunales operan de lunes a viernes durante horas de oficina. Algunos tribunales tienen horarios extendidos o sesiones de fin de semana para ciertos asuntos."
      },
      "dataSourcesCard": {
        "title": "Fuentes de Datos",
        "description": "Los resultados locales provienen de OpenStreetMap. La cobertura y los datos de contacto varían. Llame para confirmar el horario y los procedimientos."
      }
    }
  },
  "developmentRoadmap": {
    "hero": {
      "title": "Hoja de Ruta de Desarrollo",
      "subtitle": "Nuestra Visión para el Futuro",
      "description": "Siga nuestro progreso mientras construimos la plataforma de asistencia legal gratuita más completa. Esta hoja de ruta es transparente, basada en datos y enfocada en expandir el acceso a la justicia.",
      "progressTitle": "Progreso de Desarrollo"
    },
    "mission": {
      "title": "Nuestra Misión y Principios",
      "accessToJustice": {
        "title": "Acceso a la Justicia",
        "description": "Hacer que la orientación legal sea accesible para todos, independientemente de su estado económico o ubicación"
      },
      "privacyFirst": {
        "title": "Privacidad Primero",
        "description": "Protección de la privacidad mediante minimización de datos, registros temporales y retención divulgada"
      },
      "continuousImprovement": {
        "title": "Mejora Continua",
        "description": "Iterando basándonos en comentarios de usuarios y el panorama legal en evolución"
      }
    },
    "stats": {
      "completed": "Completado",
      "inProgress": "En Progreso",
      "planned": "Planificado",
      "researching": "Investigando"
    },
    "categories": {
      "all": "Todas las Categorías",
      "data": "Fuentes de Datos",
      "features": "Características",
      "infrastructure": "Infraestructura",
      "ai": "IA y Aprendizaje Automático",
      "legal": "Contenido Legal"
    },
    "filters": {
      "title": "Filtrar por Categoría",
      "viewAll": "Ver Todo"
    },
    "progress": {
      "overall": "Progreso General",
      "completion": "{{percent}}% Completo"
    },
    "status": {
      "completed": "Completado",
      "inProgress": "En Progreso",
      "planned": "Planificado",
      "researching": "Investigando"
    },
    "priority": {
      "critical": "Crítico",
      "high": "Alto",
      "medium": "Medio",
      "low": "Bajo"
    },
    "roadmapItem": {
      "estimatedCompletion": "Finalización Est.",
      "dependencies": "Dependencias",
      "challenges": "Desafíos",
      "impact": "Impacto",
      "progress": "Progreso"
    },
    "items": {
      "attorneyTools": {
        "title": "Portal de Herramientas para Abogados",
        "description": "Sección dedicada para abogados licenciados con búsqueda de registros judiciales, recursos de documentos y herramientas profesionales. Base para funciones específicas para abogados.",
        "impact": "Permite funciones especializadas para profesionales legales mientras mantiene acceso compartido a recursos centrales"
      },
      "courtlistener": {
        "title": "Integración API CourtListener",
        "description": "Integración completa con la API CourtListener del Proyecto Ley Libre para más de 8.4 millones de opiniones judiciales y expedientes federales",
        "impact": "Proporciona acceso fundamental a jurisprudencia federal y registros judiciales"
      },
      "pacer": {
        "title": "Autenticación y Acceso a Datos PACER",
        "description": "Implementar API de autenticación PACER y sistema de recuperación de documentos rentable",
        "impact": "Acceso a más de 500M de documentos judiciales federales y actualizaciones de casos en tiempo real",
        "challenges": {
          "cost": "Gestión de costos de $0.10/página",
          "rateLimit": "Cumplimiento de límites de tasa",
          "bulk": "Optimización de datos masivos"
        }
      },
      "stateStatutes": {
        "title": "Base de Datos de Leyes Estatales",
        "description": "Cobertura completa de 50 estados + DC con 5,956 estatutos penales en todas las categorías de delitos incluyendo homicidio, asalto, robo, fraude, delitos de drogas y más. Las 51 jurisdicciones vinculadas a sitios web oficiales de legislaturas.",
        "impact": "Cobertura nacional completa de estatutos penales estatales"
      },
      "aiGuidance": {
        "title": "Motor de Orientación Legal con IA",
        "description": "Sistema avanzado de IA para generar orientación legal personalizada basada en parámetros de caso. Actualmente impulsado por Claude Sonnet 4.6 con indicaciones conscientes de jurisdicción.",
        "impact": "Funcionalidad central para asistencia legal personalizada",
        "challenges": {
          "accuracy": "Validación de precisión legal",
          "bias": "Detección y mitigación de sesgos",
          "jurisdiction": "Matices específicos de jurisdicción"
        }
      },
      "attorneyDocGen": {
        "title": "Generación de Documentos para Abogados",
        "description": "28 plantillas de documentos impulsadas por IA para abogados licenciados: 17 mociones penales (los 50 estados + DC, por condado/distrito) y 11 mociones de inmigración (formato EOIR, por distrito/división). Cubre todas las fases del caso desde presentaciones iniciales hasta post-sentencia.",
        "impact": "Reduce la carga de tiempo para defensores públicos y abogados de asistencia legal con altas cargas de casos"
      },
      "publicApiV1": {
        "title": "API REST Pública v1",
        "description": "API abierta que proporciona acceso de terceros a contenido legal, cargos penales, programas de desvío, términos del glosario y reglas de eliminación de antecedentes. Incluye especificación OpenAPI, widgets integrables, soporte CORS y limitación de velocidad.",
        "impact": "Permite a organizaciones de asistencia legal y desarrolladores integrar nuestros datos en sus propias herramientas"
      },
      "securityAudit": {
        "title": "Auditoría de Seguridad y Código",
        "description": "Fortalecimiento integral de seguridad: eliminación de PII de prompts de IA, traslado de claves API de URLs a encabezados seguros, registro estructurado seguro para producción, eliminación de más de 1,400 líneas de código muerto y desinstalación de dependencias no utilizadas.",
        "impact": "Protecciones de privacidad de datos más fuertes y un código más limpio y mantenible"
      },
      "bilingualSupport": {
        "title": "Soporte Trilingüe Inglés/Español/Chino",
        "description": "Soporte trilingüe completo en toda la plataforma incluyendo orientación de casos, información de derechos, cargos penales, términos del glosario, orientación migratoria, línea de tiempo de casos, tarjetas de referencia rápida y búsqueda en todo el sitio. Más de 3,150 claves de traducción en cada idioma.",
        "impact": "Información legal accesible para comunidades hispanohablantes y de habla china que navegan el sistema de justicia"
      },
      "additionalLanguages": {
        "title": "Soporte de Idiomas Adicionales",
        "description": "Expandir más allá del inglés, español y chino para incluir vietnamita, coreano, tagalo y otros idiomas comunes en comunidades inmigrantes.",
        "impact": "Acceso más amplio para personas que no hablan inglés navegando el sistema de justicia"
      },
      "expandedJurisdictions": {
        "title": "Cobertura Jurisdiccional Ampliada",
        "description": "Agregar reglas específicas de tribunales, procedimientos locales y orientación específica de jurisdicción para estados y condados adicionales.",
        "impact": "Orientación más precisa y localmente relevante para usuarios en todo el país"
      },
      "judgeAnalytics": {
        "title": "Análisis de Jueces y Tribunales",
        "description": "Análisis estadístico de patrones de sentencia, acuerdos de culpabilidad y toma de decisiones judiciales",
        "impact": "Perspectivas predictivas para estrategia de casos y resultados",
        "challenges": {
          "privacy": "Preocupaciones de privacidad de datos",
          "significance": "Significancia estadística",
          "historicalBias": "Sesgo en datos históricos"
        }
      },
      "mobileApp": {
        "title": "Aplicación Móvil",
        "description": "Aplicaciones móviles nativas para iOS y Android con capacidades offline para situaciones de emergencia",
        "impact": "Accesibilidad durante arresto y situaciones de emergencia"
      },
      "privacyEncryption": {
        "title": "Privacidad y Encriptación Avanzadas",
        "description": "Protección de privacidad completa: detección de PII basada en NLP, seguimiento de consentimiento anónimo, encriptación en tránsito (HTTPS), encriptación en reposo (base de datos), y efimeralidad basada en sesión con eliminación de datos controlada por el usuario.",
        "impact": "Máxima protección de privacidad para usuarios vulnerables"
      },
      "clientE2E": {
        "title": "Encriptación de Extremo a Extremo del Cliente",
        "description": "Función avanzada futura: Encriptación basada en navegador donde los datos del usuario se encriptan antes de salir del dispositivo, garantizando arquitectura de conocimiento cero.",
        "impact": "Privacidad máxima para consultas extremadamente sensibles",
        "challenges": {
          "keyManagement": "Generación y almacenamiento seguro de claves en el navegador sin acceso al servidor",
          "aiCompatibility": "El procesamiento de IA requiere texto sin encriptar - compromiso entre encriptación y calidad de orientación"
        }
      }
    },
    "badges": {
      "quickWin": "Ganancia Rápida"
    },
    "getInvolved": {
      "title": "Involúcrese",
      "subtitle": "Este es un proyecto impulsado por la comunidad. Así es como puede contribuir:",
      "contribute": {
        "title": "Contribuir en GitHub",
        "description": "Enviar código, reportar errores o sugerir mejoras"
      },
      "feedback": {
        "title": "Compartir Retroalimentación",
        "description": "Díganos qué características le ayudarían más"
      },
      "spread": {
        "title": "Difundir la Palabra",
        "description": "Compartir esta herramienta con quienes necesitan asistencia legal"
      }
    },
    "featureRequest": {
      "modalTitle": "Solicitar una Característica",
      "description": "¿Tiene una idea de cómo podemos servir mejor a las personas navegando el sistema legal? Nos encantaría escucharle.",
      "nameLabel": "Su Nombre",
      "namePlaceholder": "Ingrese su nombre",
      "emailLabel": "Dirección de Correo Electrónico",
      "emailPlaceholder": "Ingrese su correo electrónico",
      "descriptionLabel": "Descripción de la Característica",
      "descriptionPlaceholder": "Describa la característica que le gustaría ver...",
      "submitButton": "Enviar Solicitud",
      "cancelButton": "Cancelar",
      "requestButton": "Solicitar una Característica",
      "validationName": "Información Faltante",
      "validationNameDesc": "Por favor complete todos los campos.",
      "validationEmail": "Correo Electrónico Inválido",
      "validationEmailDesc": "Por favor ingrese una dirección de correo electrónico válida.",
      "successTitle": "Cliente de Correo Abierto",
      "successDesc": "Su cliente de correo predeterminado debería abrirse. Por favor envíe el correo para enviar su solicitud.",
      "disclaimer": "Al enviar una solicitud de característica, usted consiente que le contactemos sobre su sugerencia. Respetamos su privacidad y no compartiremos su información."
    },
    "transparency": {
      "title": "Compromiso con la Transparencia",
      "description": "Creemos en el desarrollo abierto. Todo el progreso, desafíos y decisiones se comparten públicamente para mantener la responsabilidad y construir confianza con las comunidades a las que servimos."
    }
  },
  "missionStatement": {
    "reader": {
      "title": "Información legal.",
      "accent": "Al alcance de todos.",
      "intro": "Información gratuita y accesible y apoyo práctico para quienes afrontan el sistema de justicia penal o de control migratorio de Estados Unidos y para quienes les acompañan.",
      "technology": "La tecnología como recurso público",
      "role": "Nuestro papel",
      "privacy": "Cómo manejamos la información",
      "sources": "Fuentes y transparencia",
      "notice": "Aviso y descargos de responsabilidad",
      "explore": "Encuentre apoyo y orientación",
      "directory": "Explorar el directorio de recursos"
    },
    "hero": {
      "title": "Declaración de Misión",
      "subtitle1": "La defensa pública en Estados Unidos está subfinanciada y sobrecargada. Los defensores públicos y sus aliados son llamados a hacer lo imposible con casi nada. La brecha entre lo que las personas necesitan y lo que el sistema ofrece es estructural, y ha quedado sin resolver por demasiado tiempo. Si puede pagar a un abogado privado o asesores, ya sabe cómo el sistema funciona diferente para usted. Si, como la mayoría de las personas, no puede, se ha visto obligado a resolverlo solo. OpenDefender fue creado para cambiar eso.",
      "subtitle2": "OpenDefender es un bien público dedicado a brindar asistencia oportuna, útil y accesible a personas que se enfrentan solas al sistema de justicia penal o de aplicación de inmigración de EE.UU. El sitio es gratuito. El código de OpenDefender es abierto y se publica bajo la licencia MIT."
    },
    "publicGood": {
      "text": "Gratis · Sin cuenta requerida · Sin suscripción · Sin venta de datos, nunca"
    },
    "goals": {
      "title": "Nuestros Objetivos Principales",
      "expandAccess": {
        "title": "Expandir el Acceso a la Justicia",
        "description": "Brindar apoyo preliminar al caso, planes de acción oportunos y orientación práctica a quien lo necesite, sin costo alguno. Quienes más necesitan esto son quienes siempre han tenido que resolverlo solos, en las horas más aterradoras de sus vidas."
      },
      "supportDefenders": {
        "title": "Apoyar Flujos de Trabajo de Defensores de Clientes",
        "description": "Equipar a los defensores públicos, abogados de ayuda legal y defensores comunitarios con acceso rápido a datos agregados, herramientas procesales y recursos de apoyo, para que más de su tiempo vaya directamente a las personas a quienes sirven, tanto dentro como fuera de la sala del tribunal."
      },
      "empowerDecisions": {
        "title": "Empoderar la Toma de Decisiones Informadas",
        "description": "Permitir que las personas comprendan mejor sus derechos, opciones y próximos pasos inmediatos, a través de explicaciones claras y en lenguaje simple fundamentadas en datos confiables. Todos merecen la oportunidad de proteger la vida que han trabajado para construir."
      },
      "increaseFairness": {
        "title": "Aumentar la Eficiencia y Equidad",
        "description": "Hacer accesibles los datos legales públicos, las reglas procesales y los recursos de defensa para que abogados, defensores y familiares informados puedan encontrar rápidamente lo que necesitan, sin pasar horas buscando."
      }
    },
    "philosophy": {
      "title": "Por Qué Lo Construimos",
      "opening": "La mayoría de la tecnología legal está diseñada para gobiernos poderosos, despachos de abogados y los clientes que representan. Construimos OpenDefender para la gente.",
      "body": "La tecnología no tiene que ser extractiva y orientada a las ganancias. La tecnología moderna, incluida la IA, tiene el potencial de ser un recurso público genuino. Puede crear bienes públicos que sean gratuitos, accesibles y realmente útiles. Sin trucos. Sin recopilación de datos disfrazada de servicio público. Para las personas trabajadoras que han pasado años navegando un complejo sistema legal en su contra con poca o ninguna ayuda de su lado, ese potencial importa."
    },
    "principles": {
      "title": "Principios Rectores",
      "description": "Este proyecto está guiado por los principios de equidad, transparencia, privacidad de datos y cumplimiento con las leyes aplicables y pautas éticas que rigen la práctica legal.",
      "disclaimer": "OpenDefender no sustituye a un abogado con licencia. Es una herramienta de orientación, diseñada para ayudarle a entender lo que está ocurriendo, cuáles son sus opciones y dónde encontrar el apoyo adecuado, ya sea legal, logístico o personal."
    }
  },
  "errorRecovery": {"title": "Algo salió mal", "description": "Se produjo un error inesperado. Puede recargar esta página o volver al inicio.", "warning": "Si recarga o abandona esta página, puede perder los datos que no haya guardado. Los registros temporales del servidor caducan según lo descrito en la Política de Privacidad.", "reload": "Recargar página", "home": "Ir al inicio", "privacy": "Política de Privacidad"},
  "missingPage": {"title": "No encontramos esta página", "description": "La página que busca puede haberse movido o el enlace puede ser incorrecto.", "home": "Ir al inicio", "resources": "Explorar recursos"},
  "privacyPolicy": {
    "reader": {"contents": "En esta página · {{count}} categorías", "index": "Índice de la política de privacidad", "sources": "Fuentes de datos"},
    "hero": {
      "title": "Política de Privacidad",
      "subtitle": "Estamos comprometidos a proteger su privacidad. Esta política explica cómo manejamos su información.",
      "lastUpdated": "Última actualización: 3 de diciembre de 2026"
    },
    "notice": {
      "title": "Plataforma que prioriza la privacidad:",
      "description": "Minimizamos los datos, usamos una cookie esencial y guardamos registros de caso en memoria temporal del servidor, no en una base permanente."
    },
    "principles": {
      "title": "Nuestros Principios de Privacidad",
      "noPersonalData": {
        "title": "Minimización de Datos",
        "description": "La orientación pública no requiere nombre, correo electrónico ni teléfono. Usamos una cookie de sesión esencial de seis horas para la seguridad y la titularidad de los registros. Los registros del caso permanecen en la memoria temporal del servidor y caducan después de unas seis horas, o antes si se reinicia el servicio."
      },
      "anonymizedData": {
        "title": "Información de uso agregada",
        "description": "Puede usar la orientación pública sin crear una cuenta. Podemos usar información de uso agregada para mejorar el servicio con los siguientes fines.",
        "usage": {
          "metrics": "Comprender cómo se utiliza nuestra plataforma para mejorar la experiencia del usuario",
          "improvements": "Identificar características y recursos que son más útiles",
          "integrations": "Compartir información de uso agregada con organizaciones que quieran integrar nuestros servicios"
        }
      },
      "noSharing": {
        "title": "No Vendemos Datos Personales",
        "description": "No vendemos datos personales. Proveedores de alojamiento, seguridad, mapas y datos legales pueden procesar información limitada. Los datos de IA se envían a Anthropic solo al usar una función asistida por IA."
      }
    },
    "caseData": {
      "title": "Cómo Manejamos los Datos de la Hoja de Ruta del Caso y las Herramientas de IA",
      "summary": "El tratamiento de la información depende de la herramienta. Algunas mantienen sus respuestas en el navegador; las herramientas con IA envían información para procesarla. A continuación se explica qué sale de su dispositivo.",
      "memoryOnly": {
        "title": "Qué se almacena — y qué no",
        "description": "Los campos de texto libre y los mensajes de chat pueden contener datos que identifican a una persona o detalles sensibles del caso. Los datos del caso y la orientación generada permanecen en la memoria temporal del servidor, no en una base de datos permanente de casos públicos. Las funciones de IA procesan los campos o el texto del documento necesarios para la solicitud. La ocultación automática de identificadores es una protección adicional y puede omitir detalles sensibles."
      },
      "piiRedaction": {
        "title": "Medida adicional: redacción automática antes del procesamiento de IA",
        "description": "Antes de enviar información a Anthropic para su procesamiento con IA, intentamos eliminar identificadores comunes como números de teléfono, direcciones de correo electrónico y números de Seguro Social. Pueden quedar nombres, números de caso y otros datos que permitan identificar a una persona."
      },
      "autoDelete": {
        "title": "Registros de casos de corta duración",
        "description": "Los registros de casos, comentarios y consentimientos relacionados suelen caducar en la memoria del servidor después de unas seis horas o antes si se reinicia. Usamos identificadores codificados temporales en una base de datos compartida para coordinar el borrado entre servidores. No contienen detalles del caso. Algunos metadatos de consentimiento, auditoría y seguridad pueden permanecer en la memoria hasta que se reinicie el servicio. Los registros operativos y de proveedores tienen plazos de conservación distintos."
      },
      "serverRestart": {
        "title": "Formularios y herramientas que funcionan en su navegador",
        "description": "Las herramientas de evaluación de eliminación de antecedentes y consecuencias colaterales procesan las respuestas en su navegador. Nuestro selector de formularios para cuidadores enlaza a documentos oficiales sin recopilar las respuestas del formulario de su familia. Los materiales de admisión, los editores de cartas de las páginas de apoyo y el formulario básico y la exportación del Generador de Memorandos de Mitigación no envían su contenido para procesamiento con IA. El Generador de Cartas prepara los borradores en su navegador sin enviar los datos de la carta a Anthropic. El Pulido con IA opcional envía la información ingresada para procesarla. Siguen aplicándose las solicitudes habituales del sitio, las cookies esenciales y los registros técnicos."
      }
    },
    "documentSummarizer": {
      "title": "Privacidad del Resumidor de Documentos",
      "summary": "El Resumidor envía a Anthropic el texto extraído para generar resúmenes. Se aplican las siguientes protecciones y límites.",
      "noStorage": {
        "title": "Procesamiento temporal de documentos",
        "description": "Los bytes y el texto extraído se procesan en memoria temporal del servidor, no en una base permanente de documentos. Un reinicio puede eliminarlos antes."
      },
      "aiProcessing": {
        "title": "Procesamiento de IA por Anthropic",
        "description": "El texto del documento se envía a Anthropic para generar resúmenes. La ocultación automática puede omitir detalles sensibles. Anthropic generalmente elimina las entradas y salidas de la API dentro de 30 días, con excepciones por motivos de seguridad y requisitos legales."
      },
      "summaryNotStored": {
        "title": "Copias descargadas y compartidas",
        "description": "OpenDefender no mantiene una biblioteca pública permanente de documentos o resúmenes. Los archivos descargados, las copias impresas, el contenido del portapapeles y las copias compartidas son independientes de nuestros registros temporales. Eliminar los registros de OpenDefender no elimina esas copias. Esto también se aplica a cartas, materiales de admisión y documentos de mitigación."
      },
      "security": {
        "title": "Seguridad y consentimiento",
        "description": "El procesamiento usa conexiones cifradas. Cargue solo documentos autorizados, quite datos sensibles innecesarios y compare todo resumen de IA con el original."
      },
      "supportedFiles": {
        "title": "Qué Puede Cargar",
        "description": "Admitimos archivos PDF con texto, DOCX, TXT e imágenes claras de texto impreso dentro de los límites mostrados. Quite información personal innecesaria antes de cargar."
      },
      "tool": {
        "title": "Resumidor de Documentos",
        "description": "Obtenga un resumen en lenguaje sencillo generado por IA de un documento legal",
        "close": "Cerrar",
        "consentHeading": "Antes de cargar un documento, tenga en cuenta lo siguiente:",
        "memoryProcessing": "OpenDefender no escribe su documento en una base de datos permanente. Se procesa en memoria temporal del servidor mientras se genera el resumen.",
        "summaryLibrary": "OpenDefender no crea una biblioteca permanente de resúmenes. El resultado se devuelve a este navegador; descargue una copia si desea conservarlo.",
        "aiProcessing": "Claude, un servicio de IA de Anthropic, analizará su documento.",
        "providerRetention": "OpenDefender envía el texto del documento, incluido el extraído de imágenes, a Anthropic para resumirlo. Anthropic puede conservar ese texto y el resumen hasta 30 días y, en algunos casos, más tiempo según sus términos.",
        "courtProceedings": "Si participa en un caso legal, podrían preguntarle en el tribunal qué recursos usó para entender documentos legales, incluida esta herramienta.",
        "notLegalAdvice": "Esta herramienta ofrece resúmenes informativos, no asesoramiento legal. La IA puede cometer errores u omitir detalles importantes. Pida a un abogado que revise los documentos legales importantes.",
        "reviewLinks": "Revise:",
        "privacyLink": "Política de Privacidad",
        "termsLink": "Términos de Servicio",
        "disclosureLink": "Aviso completo",
        "consentAgreement": "Entiendo cómo se usará mi documento y acepto enviar su texto a Anthropic. Entiendo que el resumen no constituye asesoramiento legal.",
        "continue": "Continuar para Cargar el Documento",
        "chooseDifferent": "Elegir Otro Archivo",
        "dropHere": "Suelte el archivo aquí",
        "release": "Suelte para cargar",
        "clickOrDrag": "Haga clic para cargar o arrastre y suelte",
        "fileTypes": "PDF/DOCX hasta 10 MB; TXT hasta 1 MB; PNG, JPEG o WebP hasta 5 MB.",
        "imageTextNote": "Las imágenes se leen como texto antes de resumirse. Use una imagen clara de texto impreso. Es posible que no se capten la escritura a mano, los diagramas o el diseño; compare el resumen con el original.",
        "documentType": "Tipo de Documento (ayuda a mejorar la precisión)",
        "documentTypes": {
          "contract": "Contrato/Acuerdo",
          "courtFiling": "Presentación/Moción Judicial",
          "evidence": "Documento de Prueba",
          "general": "Documento Legal General",
          "policeReport": "Informe Policial"
        },
        "supported": "Formatos admitidos:",
        "back": "Atrás",
        "summarize": "Resumir Documento",
        "analyzing": "Analizando su documento...",
        "processingTime": "Los documentos grandes pueden tardar hasta un minuto",
        "qnaTitle": "Haga Preguntas Sobre Este Documento",
        "qnaDescription": "Haga preguntas de seguimiento sobre el documento. Las respuestas usan el texto y citas directas. Cada pregunta envía el texto a Anthropic; la retención estándar de API puede ser de hasta 30 días.",
        "disclaimerTitle": "Aviso",
        "disclaimerBody": "Este resumen generado por IA es solo informativo, no asesoramiento legal. Puede contener errores u omitir detalles importantes. Pida a un abogado que revise el documento original.",
        "privacyTitle": "Privacidad y retención",
        "privacyBody": "OpenDefender envía el texto del documento, incluido el extraído de imágenes, a Anthropic para resumirlo. Anthropic puede conservar ese texto y el resumen hasta 30 días y, en algunos casos, más tiempo según sus términos.",
        "downloadSummary": "Descargar Resumen",
        "another": "Resumir Otro Documento"
      }
    },
    "noDataTools": {
      "title": "Herramientas que funcionan en el navegador",
      "description": "Las herramientas de evaluación de eliminación de antecedentes y consecuencias colaterales procesan las respuestas en su navegador. Los materiales de admisión y el formulario básico y la exportación del Generador de Memorandos de Mitigación no envían su contenido para procesamiento con IA. El Pulido con IA opcional envía la información ingresada para procesarla. Las copias descargadas permanecen en su dispositivo; siguen aplicándose las solicitudes habituales del sitio y los registros técnicos."
    },
    "technical": {
      "title": "Detalles Técnicos",
      "sessions": {
        "title": "Datos de Sesión y Cookies",
        "description": "OpenDefender usa una cookie de sesión esencial, od.sid, normalmente válida durante seis horas, para la seguridad y la titularidad de los registros. El almacenamiento del navegador también recuerda ajustes como idioma y tema, y algunos límites de uso de herramientas. No usamos cookies publicitarias ni píxeles de seguimiento entre sitios. Si se interrumpe la orientación de su caso, esta pestaña puede guardar temporalmente sus respuestas para recuperarlas. Caducan a las seis horas. En una pestaña suspendida, las respuestas guardadas pueden permanecer más de seis horas hasta que se reanude la pestaña."
      },
      "logs": {
        "title": "Registros del Servidor",
        "description": "OpenDefender y su proveedor de alojamiento pueden tratar direcciones IP, identificadores de sesión, tipos de navegador y horas de acceso por motivos de seguridad y para resolver problemas técnicos. Los registros técnicos tienen plazos de conservación distintos de los datos del caso."
      },
      "external": {
        "title": "Fuentes de Datos Externas",
        "description": "Nuestra plataforma accede a bases de datos y servicios legales públicos para proporcionarle información:",
        "services": {
          "anthropic": "Anthropic Claude Sonnet 4.6: se usa para orientación sobre casos, resúmenes de documentos, redacción y resúmenes para abogados, y Pulido con IA opcional. La ocultación automática antes del procesamiento con IA puede omitir detalles sensibles. Las entradas y salidas de la API generalmente se eliminan dentro de 30 días, con excepciones por motivos de seguridad y requisitos legales, y no se usan para entrenar modelos de forma predeterminada. Consulte ",
          "anthropicTermsLink": "las condiciones comerciales de Anthropic",
          "anthropicTermsSuffix": " para obtener más información sobre su retención de datos.",
          "govInfo": "API de GovInfo.gov - para estatutos penales federales (Título 18 USC)",
          "courtListener": "API de CourtListener - para jurisprudencia y datos judiciales",
          "recap": "Archivo RECAP - para documentos judiciales federales",
          "cornell": "Instituto de Información Legal de Cornell - para estatutos legales",
          "openLaws": "API de OpenLaws - para texto de estatutos estatales y datos legales",
          "legiScan": "API de LegiScan - para rastrear cambios legislativos y actualizaciones de estatutos en diferentes jurisdicciones",
          "bjs": "API de la Oficina de Estadísticas de Justicia (BJS) - para estadísticas de criminalidad y tendencias de victimización",
          "lsc": "Corporación de Servicios Legales (LSC) - para localizar organizaciones de asistencia legal civil cerca de usted",
          "eoir": "EOIR.gov - para encontrar proveedores de servicios legales de inmigración en su área",
          "nominatim": "OpenStreetMap Nominatim - para localizar tribunales y oficinas de defensores públicos cercanos según su código postal. Su consulta de ubicación se envía a este servicio de mapeo gratuito y de código abierto."
        },
        "note": "Las consultas pueden transmitirse a estos servicios. Intentamos ocultar identificadores comunes antes del procesamiento con IA, pero la redacción automática puede omitir datos sensibles. Revise sus políticas y evite enviar información personal innecesaria."
      },
      "captcha": {
        "title": "Verificación CAPTCHA",
        "description": "Utilizamos Cloudflare Turnstile para proteger nuestras funciones impulsadas por IA contra el abuso automatizado. Cuando envía una solicitud de orientación legal, Turnstile puede recopilar información limitada del navegador (como el tipo de navegador y patrones de interacción) para verificar que usted es una persona real. Estos datos son procesados por Cloudflare y están sujetos a su política de privacidad. No recibimos ni almacenamos ningún dato personal de este proceso."
      }
    },
    "rights": {
      "title": "Sus Derechos de Privacidad",
      "description": "OpenDefender minimiza los datos y no mantiene cuentas para la orientación pública. Se aplican estas prácticas:",
      "list": {
        "noDataStored": "Sin base permanente de casos públicos; los registros de casos y comentarios caducan en la memoria del servidor después de unas seis horas",
        "sessionControl": "Cerrar el navegador no borra inmediatamente registros del servidor; la caducidad o el reinicio los elimina",
        "noTracking": "Sin cookies publicitarias ni seguimiento entre sitios; se usa una cookie de sesión esencial de seis horas"
      }
    },
    "changes": {
      "title": "Cambios a Esta Política",
      "description": "Podemos actualizar esta política de privacidad de vez en cuando. La fecha de la última actualización se muestra en la parte superior de esta página. El uso continuado de nuestra plataforma después de los cambios constituye la aceptación de la política actualizada."
    },
    "contact": {
      "title": "¿Preguntas sobre privacidad?",
      "description": "Si tiene preguntas sobre cómo protegemos su privacidad, comuníquese a través de nuestro repositorio público de GitHub o canales comunitarios."
    }
  },
  "documentLibrary": {
    "reader": {
      "heading": "Entienda los documentos de su caso.",
      "search": "Buscar un documento",
      "clear": "Borrar filtros",
      "note": "Estas guías explican documentos. Los nombres, formatos y requisitos pueden variar. Para obtener una copia de sus documentos, consulte a la oficina que los emitió.",
      "help": "¿Tiene preguntas sobre un documento?",
      "helpText": "El asistente de IA puede explicar términos generales. Un abogado puede ayudarle con preguntas sobre su caso o un plazo.",
      "chat": "Abrir el asistente de IA"
    },
    "title": "Biblioteca de Documentos del Caso",
    "subtitle": "Comprenda los documentos que puede recibir durante su caso. Cada sección se explica en lenguaje sencillo.",
    "importance": {
      "critical": "Crítico",
      "important": "Importante",
      "informational": "Informativo"
    },
    "card": {
      "purpose": "Propósito",
      "whatToDo": "Qué Hacer Con Este Documento",
      "sections": "Secciones del Documento"
    },
    "filter": {
      "label": "Filtrar por:",
      "phase": "Fase del Caso",
      "category": "Categoría",
      "allPhases": "Todas las Fases",
      "allCategories": "Todas las Categorías",
      "criminal": "Justicia Penal",
      "immigration": "Inmigración",
      "showing": "{{count}} documentos"
    },
    "tabs": {
      "criminal": "Justicia Penal",
      "immigration": "Inmigración"
    },
    "noDocuments": "Ningún documento coincide con sus filtros.",
    "cta": {
      "title": "¿Necesita Orientación Personalizada?",
      "description": "Nuestro asistente de IA puede ayudarle a entender qué documentos debería tener para su situación específica.",
      "button": "Obtener Orientación"
    }
  },
  "documents": {
    "citationTicket": {
      "title": "Citación / Multa",
      "description": "Un aviso escrito dado por delitos menores en lugar de un arresto físico.",
      "purpose": "Este documento le notifica oficialmente los cargos en su contra y le dice cuándo y dónde debe comparecer ante el tribunal. Sirve como su citación judicial.",
      "whatToDo": "¡Guarde este documento! Anote la fecha de la corte y el número de caso. No presentarse en la fecha indicada puede resultar en una orden de arresto.",
      "sections": {
        "charges": { "label": "Delito/Cargos Listados", "explanation": "Esta sección muestra de qué se le acusa. Hace referencia a leyes o códigos específicos que supuestamente violó." },
        "courtDate": { "label": "Fecha de Comparecencia", "explanation": "Esta es la fecha y hora en que DEBE presentarse en la corte. Faltar a esta fecha puede resultar en cargos adicionales y una orden de arresto." },
        "caseNumber": { "label": "Número de Caso/Citación", "explanation": "Un identificador único para su caso. Necesitará este número para buscar su caso en línea o al llamar a la corte." },
        "bailAmount": { "label": "Monto de Fianza", "explanation": "La cantidad de dinero que puede necesitar pagar para ser liberado o evitar la cárcel. No todas las citaciones incluyen esto." }
      }
    },
    "arrestWarrant": {
      "title": "Orden de Arresto",
      "description": "Una orden judicial que autoriza a la policía a arrestarlo.",
      "purpose": "Este documento, firmado por un juez, da a la policía autoridad legal para arrestarlo. Significa que un juez encontró suficiente evidencia (causa probable) para creer que cometió un delito.",
      "whatToDo": "Si le muestran una orden, no resista. Pida una copia y anote el nombre del juez y los cargos listados. Contacte a un abogado inmediatamente.",
      "sections": {
        "probableCause": { "label": "Declaración de Causa Probable", "explanation": "Esto explica por qué el juez cree que pudo haber cometido un delito. Resume la evidencia o acusaciones en su contra." },
        "judgeSignature": { "label": "Firma del Juez", "explanation": "Una orden de arresto válida debe estar firmada por un juez o magistrado. Sin esta firma, la orden puede no ser válida." },
        "chargesListed": { "label": "Cargos Listados", "explanation": "Los delitos específicos de los que se le acusa. Esto determina qué tan serio es su caso y qué penalidades podría enfrentar." }
      }
    },
    "propertyVoucher": {
      "title": "Comprobante de Propiedad",
      "description": "Un recibo que lista todos los artículos personales tomados durante el arresto.",
      "purpose": "Esta es su prueba de qué pertenencias tomó la policía cuando fue arrestado. Necesitará esto para recuperar su propiedad después de que se resuelva su caso.",
      "whatToDo": "¡Guarde este documento! Verifique que todos los artículos estén listados correctamente. Necesitará el número del comprobante para reclamar su propiedad. Reporte cualquier artículo faltante inmediatamente.",
      "sections": {
        "itemsList": { "label": "Artículos Listados", "explanation": "Una lista detallada de todo lo que le quitaron - cartera, teléfono, joyas, cantidades de dinero, etc. Verifique que sea preciso antes de firmar." },
        "voucherNumber": { "label": "Número de Comprobante", "explanation": "El número único que necesitará para recuperar su propiedad. Anótelo por separado en caso de que pierda el papel." },
        "officerInfo": { "label": "Información del Oficial", "explanation": "El nombre y número de placa del oficial que tomó su propiedad. Esto ayuda si hay disputas sobre sus pertenencias." }
      }
    },
    "bookingPapers": {
      "title": "Papeles de Registro",
      "description": "Documentos creados cuando es procesado en la cárcel.",
      "purpose": "Estos papeles registran su información de arresto, los cargos en su contra y su información personal. Se convierten en parte de su registro de arresto.",
      "whatToDo": "Revise la precisión. Errores en los papeles de registro pueden causar problemas después. Anote su número de registro - la familia puede usarlo para localizarlo o pagar la fianza.",
      "sections": {
        "personalInfo": { "label": "Información Personal", "explanation": "Su nombre, dirección, fecha de nacimiento y descripción física. Asegúrese de que sea preciso para evitar problemas de identidad." },
        "arrestDetails": { "label": "Detalles del Arresto", "explanation": "Cuándo, dónde y por qué fue arrestado. Esta información será importante para su defensa." },
        "bookingNumber": { "label": "Número de Registro", "explanation": "Un identificador único para su estadía en la cárcel. Los familiares pueden usarlo para encontrarlo en el sistema de la cárcel o arreglar la fianza." }
      }
    },
    "mirandaAcknowledgment": {
      "title": "Reconocimiento de Derechos Miranda",
      "description": "Un formulario que documenta que fue informado de sus derechos.",
      "purpose": "Esto documenta que la policía le informó sobre su derecho a permanecer en silencio y su derecho a un abogado antes de interrogarlo.",
      "whatToDo": "No tiene que firmar esto. Si lo hace, no significa que esté renunciando a sus derechos - aún puede permanecer en silencio y pedir un abogado en cualquier momento.",
      "sections": {
        "rightsListed": { "label": "Derechos Listados", "explanation": "Sus derechos Miranda: derecho a permanecer en silencio, todo lo que diga puede usarse en su contra, derecho a un abogado, derecho a un abogado gratuito si no puede pagarlo." },
        "waiverSection": { "label": "Sección de Renuncia", "explanation": "Esto pregunta si renuncia voluntariamente a estos derechos. NO tiene que firmar esto. Incluso si lo hace, puede invocar sus derechos en cualquier momento durante el interrogatorio." }
      }
    },
    "criminalComplaint": {
      "title": "Denuncia Penal",
      "description": "El documento formal que oficialmente lo acusa de un delito.",
      "purpose": "Esta es la declaración oficial del fiscal de qué delitos se le acusa y los hechos básicos que afirman prueban su culpabilidad. Inicia su caso penal.",
      "whatToDo": "Lea esto cuidadosamente con su abogado. Le dice exactamente de qué se le acusa. Su estrategia de defensa se construirá en respuesta a estas acusaciones.",
      "sections": {
        "charges": { "label": "Cargos Penales", "explanation": "Los delitos específicos de los que se le acusa, incluyendo el grado (delito menor vs. delito grave). Cada cargo tiene diferentes penalidades potenciales." },
        "factsAlleged": { "label": "Declaración de Hechos", "explanation": "La versión del fiscal de lo que pasó. Esto es lo que intentarán probar en el juicio. Su abogado buscará debilidades en esta historia." },
        "statuteCitations": { "label": "Citas de Estatutos", "explanation": "Las leyes específicas que supuestamente violó. Estas secciones de código definen lo que el fiscal debe probar para condenarlo." }
      }
    },
    "arraignmentNotice": {
      "title": "Aviso de Lectura de Cargos",
      "description": "Aviso de su primera comparecencia ante la corte después del arresto.",
      "purpose": "Esto le dice cuándo y dónde debe presentarse para su lectura de cargos - la audiencia donde se le informará formalmente los cargos y se le pedirá declarar.",
      "whatToDo": "No falte a esta fecha. Llegue temprano. El juez le pedirá que introduzca una declaración — su abogado debe aconsejarle cuál elegir. Si aún no tiene uno, informe al juez en esta audiencia.",
      "sections": {
        "courtLocation": { "label": "Ubicación de la Corte", "explanation": "El juzgado específico, número de sala y dirección donde debe presentarse. Llegue temprano para pasar seguridad y encontrar la sala correcta." },
        "dateTime": { "label": "Fecha y Hora", "explanation": "Exactamente cuándo debe presentarse. Faltar a esta fecha probablemente resultará en una orden de arresto." },
        "caseNumber": { "label": "Número de Caso", "explanation": "Su identificador único de caso. Use esto para registrarse con el secretario de la corte cuando llegue." }
      }
    },
    "bailBondOrder": {
      "title": "Orden de Fianza",
      "description": "La decisión de la corte sobre la fianza y condiciones para su liberación.",
      "purpose": "Este documento explica cuánta fianza debe, cualquier condición que debe seguir mientras esté liberado, y las consecuencias de violar esas condiciones.",
      "whatToDo": "Siga TODAS las condiciones estrictamente. Las violaciones pueden resultar en re-arresto y revocación de la fianza. Guarde este documento - lista su próxima fecha de corte.",
      "sections": {
        "bailAmount": { "label": "Monto de Fianza", "explanation": "El dinero requerido para su liberación. Puede pagar el monto completo (reembolsado después del caso) o usar un fiador (típicamente 10–15% no reembolsable, varía según el estado)." },
        "conditions": { "label": "Condiciones de Liberación", "explanation": "Reglas que debe seguir mientras esté en libertad bajo fianza - como no contactar a ciertas personas, no salir del estado, o pruebas de drogas. Romper estas puede enviarlo de vuelta a la cárcel." },
        "nextCourtDate": { "label": "Próxima Fecha de Corte", "explanation": "Su próxima comparecencia requerida. Faltar a esta fecha confisca su dinero de fianza y resulta en una orden de arresto." }
      }
    },
    "discoveryDocuments": {
      "title": "Documentos de Descubrimiento",
      "description": "Evidencia que el fiscal debe compartir con su defensa.",
      "purpose": "Estos son todos los materiales que el fiscal planea usar en su contra en el juicio. Su abogado tiene derecho a ver esta evidencia para preparar su defensa.",
      "whatToDo": "Revise estos cuidadosamente con su abogado. El descubrimiento puede revelar debilidades en el caso del fiscal o evidencia que apoya su inocencia.",
      "sections": {
        "policeReports": { "label": "Informes Policiales", "explanation": "Relatos escritos de los oficiales de lo que pasó. Estos a menudo contienen detalles que pueden ser cuestionados o contradichos por otra evidencia." },
        "witnessStatements": { "label": "Declaraciones de Testigos", "explanation": "Lo que los testigos le dijeron a la policía. Su abogado analizará estos para inconsistencias y preparará el contrainterrogatorio." },
        "evidenceList": { "label": "Lista de Evidencia", "explanation": "Evidencia física, videos, fotos, resultados de laboratorio, etc. Su abogado puede cuestionar cómo se recolectó o interpretó esta evidencia." }
      }
    },
    "pleaOffer": {
      "title": "Oferta de Acuerdo",
      "description": "Una oferta escrita del fiscal para resolver su caso sin juicio.",
      "purpose": "Esto propone un trato: declararse culpable de ciertos cargos a cambio de penalidades reducidas o cargos retirados. Aproximadamente el 90% de los casos se resuelven mediante acuerdos.",
      "whatToDo": "Discuta esto cuidadosamente con su abogado antes de responder. Considere la fuerza de la evidencia, resultados potenciales del juicio y circunstancias personales. No tiene que aceptar.",
      "sections": {
        "offeredCharges": { "label": "Cargos a los que se Declararía", "explanation": "Los cargos específicos a los que admitiría culpabilidad. Estos pueden ser menos serios que sus cargos originales." },
        "recommendedSentence": { "label": "Sentencia Recomendada", "explanation": "Qué castigo recomienda el fiscal. Nota: El juez no tiene que seguir esta recomendación." },
        "deadline": { "label": "Fecha Límite de la Oferta", "explanation": "Cuánto tiempo tiene para aceptar este trato. Después de la fecha límite, la oferta puede ser retirada o volverse menos favorable." }
      }
    },
    "subpoena": {
      "title": "Citación Judicial",
      "description": "Una orden judicial que le requiere comparecer ante la corte o proporcionar documentos.",
      "purpose": "Esto lo obliga legalmente a testificar como testigo o producir documentos/registros. Ignorar una citación puede resultar en cargos por desacato.",
      "whatToDo": "¡Tome esto en serio! Contacte a un abogado si tiene preocupaciones sobre testificar. Debe presentarse en la fecha listada a menos que un juez lo excuse.",
      "sections": {
        "appearanceRequired": { "label": "Detalles de Comparecencia", "explanation": "Cuándo y dónde debe presentarse. Esto no es opcional - no presentarse puede resultar en arresto." },
        "documentsRequested": { "label": "Documentos Solicitados", "explanation": "Registros o artículos específicos que debe traer. Una 'citación duces tecum' requiere que produzca documentos." }
      }
    },
    "sentencingOrder": {
      "title": "Orden de Sentencia / Fallo",
      "description": "El documento oficial que establece su sentencia después de la condena.",
      "purpose": "Esta es la decisión final de la corte sobre su castigo - tiempo en cárcel, multas, libertad condicional, servicio comunitario, etc. Se convierte en parte de su registro permanente.",
      "whatToDo": "Revise la precisión. Entienda todas las condiciones que debe seguir. Conozca su fecha límite de apelación (usualmente 30 días). Guarde este documento para sus registros.",
      "sections": {
        "sentenceImposed": { "label": "Sentencia Impuesta", "explanation": "Su castigo específico - tiempo en cárcel/prisión, si está suspendido, y cómo se cumplirá (tiempo directo vs. libertad laboral, etc.)." },
        "finesRestitution": { "label": "Multas y Restitución", "explanation": "Dinero que debe - cuotas de la corte, multas y pagos a víctimas. Estas son deudas legalmente exigibles." },
        "probationTerms": { "label": "Términos de Libertad Condicional", "explanation": "Reglas que debe seguir durante la libertad condicional - reportarse a un oficial, pruebas de drogas, restricciones de viaje, etc. Las violaciones pueden significar tiempo en cárcel." },
        "appealRights": { "label": "Derechos de Apelación", "explanation": "Información sobre su derecho a apelar la condena o sentencia. Típicamente tiene 30 días para presentar una apelación." }
      }
    },
    "noticeToAppearI862": {
      "title": "Notificación de Comparecencia (NTA)",
      "description": "El documento principal de cargos que inicia los procedimientos de deportación.",
      "purpose": "Este es el aviso formal de ICE de que quieren deportarlo. Le ordena comparecer ante un juez de inmigración y lista las razones por las que afirman que puede ser removido de EE.UU.",
      "whatToDo": "Consiga un abogado de inmigración INMEDIATAMENTE. Anote su número A y fecha de audiencia. Consulte la lista de servicios legales gratuitos proporcionada. Nunca falte a su audiencia - resulta en orden de deportación automática.",
      "sections": {
        "aNumber": { "label": "Número de Registro de Extranjero (Número A)", "explanation": "Su identificador único de 9 dígitos en el sistema de inmigración. Necesita esto para verificar el estado de su caso en línea o por teléfono." },
        "charges": { "label": "Cargos de Inmigración", "explanation": "Las razones legales por las que ICE afirma que puede ser deportado - visa vencida, entrada sin inspección, condena penal, etc." },
        "hearingInfo": { "label": "Información de la Audiencia", "explanation": "Fecha, hora y ubicación de su audiencia en la corte de inmigración. A veces dice 'Por Determinar' y recibirá un aviso separado después." },
        "legalServices": { "label": "Lista de Servicios Legales Gratuitos", "explanation": "Información de contacto para abogados de inmigración gratuitos o de bajo costo en su área. Llame inmediatamente." }
      }
    },
    "recordDeportableAlienI213": {
      "title": "Registro de Extranjero Deportable/Inadmisible",
      "description": "El registro de ICE de su arresto y las razones de la detención.",
      "purpose": "Esto documenta cómo y por qué fue arrestado por oficiales de inmigración, incluyendo cualquier declaración que haya hecho. A menudo se usa como evidencia en su contra.",
      "whatToDo": "Revise esto cuidadosamente con un abogado. Verifique errores en los hechos. Cualquier declaración que haya hecho puede ser cuestionada si no fue informado apropiadamente de sus derechos.",
      "sections": {
        "arrestCircumstances": { "label": "Circunstancias del Arresto", "explanation": "Cómo, cuándo y dónde ICE lo arrestó. Esto puede incluir si tenían una orden apropiada." },
        "statementsRecorded": { "label": "Declaraciones Registradas", "explanation": "Lo que ICE dice que les dijo durante el arresto. Estas declaraciones pueden usarse en su contra, así que verifique su precisión con su abogado." }
      }
    },
    "bondHearingNotice": {
      "title": "Aviso de Audiencia de Fianza",
      "description": "Aviso de su audiencia para solicitar liberación de la detención de inmigración.",
      "purpose": "Esto le dice cuándo puede pedirle a un juez de inmigración que fije una fianza para que pueda ser liberado de la detención mientras su caso procede.",
      "whatToDo": "Prepare evidencia de que no es un riesgo de fuga ni un peligro - vínculos comunitarios, empleo, familia en EE.UU., etc. Un abogado puede mejorar significativamente sus posibilidades.",
      "sections": {
        "hearingDate": { "label": "Fecha de Audiencia", "explanation": "Cuándo puede presentar su caso para liberación. Faltar a esto significa que permanece detenido hasta su audiencia de remoción." },
        "eligibilityInfo": { "label": "Información de Elegibilidad", "explanation": "Algunas personas no son elegibles para fianza debido a historial criminal u otros factores. Un abogado puede explicar su situación específica." }
      }
    },
    "warrantOfRemovalI205": {
      "title": "Orden de Remoción/Deportación",
      "description": "La orden que autoriza a ICE a deportarlo físicamente.",
      "purpose": "Esto significa que un juez de inmigración ha ordenado su remoción e ICE ahora puede ejecutar la deportación. Esto se emite después de que haya perdido su caso o renunciado al derecho de combatirlo.",
      "whatToDo": "Contacte a un abogado inmediatamente sobre opciones de apelación. Puede tener tiempo limitado (30 días para apelación al BIA). Verifique si califica para algún alivio o protección.",
      "sections": {
        "removalOrder": { "label": "Orden de Remoción", "explanation": "La orden oficial de que debe salir de Estados Unidos. Incluye la base legal para su remoción." },
        "appealDeadline": { "label": "Fecha Límite de Apelación", "explanation": "Cuánto tiempo tiene para impugnar esta orden. Perder esta fecha límite puede eliminar sus opciones para quedarse y luchar." }
      }
    },
    "orderOfSupervisionI220B": {
      "title": "Orden de Supervisión",
      "description": "Condiciones para liberación cuando tiene una orden de remoción pero no puede ser deportado inmediatamente.",
      "purpose": "Si tiene una orden final de deportación pero su país de origen no lo acepta o hay otras barreras, ICE puede liberarlo bajo supervisión con condiciones estrictas.",
      "whatToDo": "Siga TODAS las condiciones estrictamente. Repórtese según lo requerido. Las violaciones pueden resultar en re-detención. Continúe trabajando con un abogado en opciones.",
      "sections": {
        "reportingRequirements": { "label": "Requisitos de Reporte", "explanation": "Con qué frecuencia y dónde debe presentarse con ICE. Faltar a un reporte puede resultar en detención inmediata." },
        "travelRestrictions": { "label": "Restricciones de Viaje", "explanation": "Límites sobre dónde puede viajar. Típicamente no puede salir del área sin permiso y definitivamente no puede salir de EE.UU." }
      }
    },
    "expeditedRemovalI860": {
      "title": "Aviso de Remoción Expedita",
      "description": "Una orden para deportación rápida sin audiencia en la corte.",
      "purpose": "Esto se usa cuando alguien es atrapado en o cerca de la frontera sin documentos de entrada válidos. Permite la deportación sin ver a un juez de inmigración.",
      "whatToDo": "Si teme persecución en su país de origen, DEBE decirle al oficial inmediatamente. Diga 'Tengo miedo de regresar a mi país.' Esto activa una entrevista de miedo creíble.",
      "sections": {
        "removalGrounds": { "label": "Fundamentos para Remoción", "explanation": "Por qué ICE afirma que puede ser removido rápidamente - usualmente entrada sin inspección o con documentos fraudulentos." },
        "fearClaim": { "label": "Miedo de Regresar", "explanation": "Si tiene miedo de regresar a su país (miedo de violencia, persecución, etc.), DEBE expresar este miedo para obtener una audiencia. Esta es su única oportunidad de evitar la remoción inmediata." }
      }
    },
    "guidance": {
      "documentsSection": {
        "title": "Documentos Que Debería Tener",
        "description": "Basado en la etapa de su caso, debería haber recibido estos documentos importantes. Haga clic en cualquier documento para aprender más.",
        "noneFound": "No se esperan documentos específicos en esta etapa.",
        "learnMore": "Aprender Más",
        "viewLibrary": "Ver Todos los Documentos"
      }
    }
  },
  "guidance": {
    "ohioSavedChargeNotice": "Se necesita confirmar la selección del cargo. La hoja de ruta guardada está oculta porque puede depender de un cargo que no pudimos verificar. Una nueva sesión permite elegir un cargo; el formulario también ofrece una opción para quienes no conocen sus cargos.",
    "checkOhioCharges": "Volver a comprobar los cargos de Ohio",
    "yourCharges": {
      "pendingReviewWarning": {
        "title": "Aún no revisado por un abogado.",
        "body": "Esta explicación es solo un punto de partida general. Verifique los detalles con un abogado defensor penal autorizado antes de depender de ella."
      },
      "translationDraftWarning": {
        "title": "Traducción provisional.",
        "body": "Esta traducción fue generada automáticamente y aún no ha sido revisada por un profesional legal bilingüe. Verifique términos críticos con su abogado."
      },
      "jurisdictionCoverageWarning": {
        "title": "Los detalles específicos del estado aún no están verificados.",
        "body": "Esta es información general sobre el cargo. Aún no tenemos detalles estatales verificados para este cargo. Pida a un abogado autorizado que confirme la regla, los plazos y las penas de su caso."
      }
    },
    "validation": {
      "sourcePending": "La orientación principal está lista. Las verificaciones opcionales de fuentes aún están en curso.",
      "sourceComplete": "La orientación principal está lista. Las verificaciones opcionales de fuentes se incluyen cuando están disponibles.",
      "sourceUnavailable": "Algunos detalles de verificación opcionales no están disponibles en este momento; la hoja de ruta principal no se ve afectada."
    }
  },
  "chat": {
  "openChat": "Abrir chat de orientación legal",
  "progress": {
    "step": "Paso {{current}} de {{total}}",
    "safety": "Seguridad",
    "safetyDesc": "Verificando si necesita ayuda inmediata",
    "location": "Ubicación",
    "locationDesc": "Díganos dónde está su caso",
    "charges": "Cargos",
    "chargesDesc": "Seleccione los cargos que enfrenta",
    "situation": "Situación",
    "situationDesc": "La etapa y estado actual de su caso",
    "details": "Detalles",
    "detailsDesc": "Describa lo que pasó para orientación personalizada"
  },
  "concerns": {
    "employment": "Impacto Laboral",
    "childcare": "Cuidado de Niños",
    "familyCare": "Cuidado Familiar",
    "housing": "Vivienda",
    "finances": "Finanzas",
    "transportation": "Transporte",
    "mentalHealth": "Salud Mental y Tratamiento",
    "personalHealth": "Salud Personal",
    "immigration": "Estatus Migratorio",
    "reputation": "Reputación",
    "courtLogistics": "Logística del Tribunal",
    "done": "Continuar",
    "selectPrompt": "Toque todas las que apliquen, luego Continuar",
    "selected": "seleccionadas",
    "none": "Ninguna seleccionada"
  },
  "messages": {
    "welcome": "¡Hola! Soy un asistente de IA que ofrece información educativa general. Una cookie y registros temporales en memoria respaldan el chat; Anthropic procesa los mensajes de IA según lo divulgado.\n\n¿Está en una situación urgente ahora mismo?",
    "emergencyAdviceFull": "🚨 **Durante un Arresto o Detención**\n\n**Resistencia física:** La resistencia física, incluso a un arresto ilegal, puede ponerle en peligro físico y resultar en cargos adicionales. La vía apropiada para impugnar un arresto ilegal es a través del proceso legal posterior, no en el momento del encuentro.\n\n**Derecho a permanecer en silencio:** La Quinta Enmienda protege contra la autoincriminación. Este derecho se ejerce declarando claramente que lo está invocando. Los tribunales han sostenido que la policía debe detener el interrogatorio una vez que este derecho se invoca claramente. No tiene que responder preguntas sobre adónde va, qué está haciendo o dónde vive.\n\n**Derecho a un abogado:** Las garantías Miranda durante un interrogatorio bajo custodia incluyen el derecho a guardar silencio y a solicitar un abogado; estas protecciones no dependen de que se hayan presentado cargos formales. El derecho a un abogado de la Sexta Enmienda comienza cuando se inicia el proceso penal formal, no por el solo hecho del arresto. Esto incluye una comparecencia inicial ante un juez en la que se informa de la acusación y se restringe la libertad, incluso antes de una acusación formal por un gran jurado o de la audiencia formal de lectura de cargos.\n\nUna solicitud clara de un abogado durante un interrogatorio bajo custodia exige que el interrogatorio se detenga. Por regla general, la policía no puede reanudarlo sin un abogado presente; hay excepciones, como cuando la persona inicia otra conversación y renuncia válidamente al derecho, o tras una interrupción de la custodia que cumpla los requisitos legales. Las personas que no pueden pagar un abogado pueden recibir uno designado por el tribunal en los casos penales que cumplan los requisitos. La elegibilidad y el procedimiento de designación dependen del cargo y la jurisdicción. Miranda también contempla un abogado antes del interrogatorio bajo custodia para quien no puede pagarlo y desea asistencia; las autoridades pueden optar por no interrogar.\n\n**Consentimiento a registros:** Negarse claramente al consentimiento de un registro preserva ciertos derechos y protecciones para su caso, incluso si los oficiales aún realizan el registro.\n\n**Documentación:** Información como números de placa de los oficiales, números de patrulla e identidades de testigos presentes es típicamente útil para un abogado que revisa el incidente.\n\n---\n**¿Qué le gustaría hacer ahora?**",
    "mainMenu": "¿En qué puedo ayudarle?",
    "stateQuestion": "Vamos a darle orientación personalizada. Primero, ¿en qué estado está su caso?",
    "chargeQuestion": "Entendido, {{state}}. ¿Qué cargos enfrenta? Seleccione todos los que apliquen.",
    "stageQuestion": "¿En qué etapa está su caso?",
    "custodyQuestion": "¿Está actualmente bajo custodia o ha sido liberado?",
    "attorneyQuestion": "¿Tiene un abogado o defensor público?",
    "descriptionPrompt": "Gracias por esa información. Ahora, describa brevemente lo que pasó; esto ayuda a dar orientación más relevante.\n\n(Su información es analizada por IA. Intentamos ocultar identificadores comunes, pero la redacción puede omitir datos. Evite información sensible innecesaria. La retención temporal y de Anthropic se explica en la Política de Privacidad.)",
    "descriptionPromptWithWarning": "Gracias. Antes del siguiente paso — **no necesita decirle qué pasó.**\n\nPodemos explicarle sus derechos, qué sigue y a quién llamar sin conocer ningún detalle de su caso.\n\nSi decide compartir detalles: nada aquí es privado o confidencial. No existe protección de privilegio abogado-cliente. Anthropic generalmente elimina sus mensajes en un plazo de 30 días, con excepciones por seguridad o requisitos legales. Pueden divulgarse si un tribunal o agencia gubernamental los solicita.\n\nLa opción más segura para la mayoría: omita los detalles. Su orientación seguirá siendo específica para sus cargos y estado.",
    "privilegeWarning": "Gracias. Antes del siguiente paso — **no necesita decirle qué pasó.**\n\nPodemos explicarle sus derechos, qué sigue y a quién llamar sin conocer ningún detalle de su caso.\n\nSi decide compartir detalles: nada aquí es privado o confidencial. No existe protección de privilegio abogado-cliente. Anthropic generalmente elimina sus mensajes en un plazo de 30 días, con excepciones por seguridad o requisitos legales. Pueden divulgarse si un tribunal o agencia gubernamental los solicita.\n\nLa opción más segura para la mayoría: omita los detalles. Su orientación seguirá siendo específica para sus cargos y estado.",
    "privilegeAcknowledged": "Entendido. Adelante — tómese su tiempo.",
    "concernsQuestion": "¿Qué es lo que más le preocupa? Seleccione todas las que apliquen:",
    "generating": "Gracias. Ahora estoy revisando su situación y preparando su orientación personalizada. Esto puede tomar un momento...",
    "stillWorking": "Todavía trabajando en su orientación... Las situaciones legales complejas requieren un análisis cuidadoso. Gracias por su paciencia.",
    "guidanceReady": "¡Su orientación legal está lista! He preparado un resumen de su situación, plazos importantes, sus derechos y próximos pasos recomendados.\n\nPuede exportar esto para guardarlo en sus registros.",
    "error": "Lo siento, encontré un problema al generar su orientación. Por favor intente de nuevo o contacte soporte si el problema continúa.",
    "captchaRequired": "Por favor complete la verificación a continuación y luego toque Reintentar.",
    "immigrationSummary": "**Información sobre Aplicación de Inmigración**\n\nSi le preocupa la aplicación de inmigración, esto es lo que importa legalmente.\n\n**Derecho a permanecer en silencio:** Este derecho aplica a preguntas sobre estatus migratorio. Las personas no están obligadas a responder preguntas sobre dónde nacieron, cómo entraron al país o su estatus migratorio.\n\n**Derecho a un abogado:** Este derecho existe en los procedimientos de inmigración. Hablar con un abogado antes de responder preguntas o firmar documentos es generalmente aconsejable.\n\n**Entrada al hogar:** Los oficiales de inmigración típicamente requieren una orden judicial firmada por un juez para entrar a un hogar. Una orden administrativa de ICE (Formulario I-200) no tiene la misma autoridad.\n\n**Documentos:** Firmar documentos sin revisión legal puede renunciar a derechos. Las personas en esta situación típicamente se benefician de hablar con un abogado antes de firmar cualquier cosa.\n\nPara orientación completa sobre inmigración, visite nuestra página de [Guía de Inmigración](/immigration-guidance).\n\n**¿En qué más puedo ayudarle?**",
    "immigrationMenu": "¿Cómo podemos ayudarle con inmigración?",
    "immigrationSituation": "Puedo ayudarle con preguntas relacionadas con inmigración. **¿Qué describe mejor su situación?**",
    "immigrationUrgent": {
      "reminder": "🚨 **Información Inmediata sobre Derechos:**\n\n• Permanecer calmado ayuda a preservar la seguridad y las opciones para un desafío legal posterior.\n• El derecho a permanecer en silencio aplica. Las preguntas sobre estatus migratorio no tienen que responderse.\n• Preguntar si es libre de irse es una forma reconocida de determinar si está siendo detenido.\n• Firmar documentos sin entenderlos puede renunciar a derechos.\n• El derecho a hablar con un abogado aplica.\n\n**¿Dónde está ocurriendo esto?**",
      "atHome": "🏠 **Sus Derechos en Casa:**\n\n• Se requiere una orden judicial firmada por un juez para entrar a un hogar. Una orden administrativa de ICE (Formulario I-200) no tiene la misma autoridad.\n• Declarar en la puerta que no consiente la entrada es una afirmación legalmente reconocida de derechos.\n• Si los oficiales entran sin una orden judicial, eso es relevante para cualquier desafío legal posterior.\n• Información como nombres y números de placa de los oficiales es típicamente útil para un abogado que revisa el incidente.\n\n📞 **Contactos de Emergencia:**\n• Foro Nacional de Inmigración: 1-800-954-6287\n• ACLU: Envíe \"IMMIGRANT\" al 88823\n\n**Conecte con un abogado de inmigración inmediatamente:**",
      "atWork": "💼 **Sus Derechos en el Trabajo:**\n\n• El derecho a permanecer en silencio aplica en encuentros laborales con autoridades de inmigración.\n• Una orden debe especificar el lugar y los nombres de las personas que cubre. Leerla cuidadosamente es importante.\n• Las declaraciones hechas durante el encuentro pueden usarse en procedimientos de inmigración.\n• Las preguntas sobre estatus migratorio no tienen que responderse.\n• Un abogado puede estar presente durante el interrogatorio.\n\n📋 Su empleador no puede tomar represalias contra usted por ejercer sus derechos.\n\n**Aprenda más sobre redadas en el trabajo y responsabilidades del empleador:**",
      "inPublic": "🚶 **Sus Derechos en Público/en Puntos de Control:**\n\n• El derecho a permanecer en silencio sobre estatus migratorio aplica en encuentros públicos.\n• En puntos de control migratorio, pueden hacerse preguntas sobre ciudadanía. Este derecho al silencio sigue aplicando.\n• Permanecer calmado ayuda a preservar la seguridad y las opciones para un desafío legal posterior.\n• Si es detenido, el derecho a hablar con un abogado aplica.\n\n📞 **Contactos de Emergencia:**\n• Foro Nacional de Inmigración: 1-800-954-6287\n• DOJ Revisión de Inmigración: 1-800-898-7180\n\n**Conecte con un abogado de inmigración:**"
    },
    "immigrationPlanning": {
      "question": "**¿Para quién está planeando?**\n\nTenemos recursos para ayudarle a prepararse:",
      "myself": "Para planificación personal, considere:\n\n• **Conozca sus derechos** antes de cualquier encuentro\n• **Prepare una tarjeta de contacto de emergencia** con información de abogado\n• **Mantenga documentos importantes** en un lugar seguro y accesible\n• **Cree un plan de comunicación familiar**\n\nSi tiene DACA, TPS u otro estatus protegido, manténgase informado sobre renovaciones y fechas límite:",
      "family": "**Recursos de Planificación Familiar:**\n\nPreparando a su familia para posible aplicación de inmigración:\n\n• Designe una persona de confianza para decisiones de cuidado de niños\n• Prepare documentos de poder notarial\n• Mantenga copias de documentos importantes accesibles\n• Cree un plan de emergencia familiar\n• Conozca los derechos de sus hijos en la escuela\n\nAcceda a nuestra guía completa de planificación familiar:",
      "workplace": "**Preparación del Lugar de Trabajo:**\n\nPrepare su lugar de trabajo para posible aplicación de ICE:\n\n• Conozca la diferencia entre órdenes judiciales y administrativas\n• Entienda los derechos del empleador y empleado\n• Cree un plan de respuesta en el trabajo\n• Sepa dónde obtener ayuda legal\n\nAcceda a nuestra guía de redadas en el trabajo:"
    },
    "immigrationDetained": {
      "question": "**¿Cuál es la situación actual de detención?**",
      "iceDetention": "**Si está en Detención de ICE:**\n\n📞 **Sus Derechos en Detención:**\n• Derecho a hacer llamadas telefónicas a familia y abogado\n• Derecho a contactar su consulado\n• Derecho a solicitar audiencia de fianza (en la mayoría de casos)\n• Derecho a un intérprete\n\n💰 **Información de Fianza:**\n• Las cantidades de fianza típicamente van de $1,500 a $25,000+\n• Ciertas condenas penales pueden hacerlo inelegible para fianza\n• Un juez considerará vínculos con la comunidad, riesgo de fuga y peligro\n\n**Aprenda sobre audiencias de fianza y cómo prepararse:**",
      "countyJail": "**Si está en Cárcel del Condado con Retención de Inmigración:**\n\n📋 **Lo Que Esto Significa:**\n• ICE ha solicitado que la cárcel lo retenga hasta 48 horas después de su caso penal\n• La retención es una SOLICITUD, no una orden (en muchos estados)\n• Algunas cárceles se niegan a cumplir con estos retenedores\n\n⚖️ **Sus Derechos:**\n• Todavía puede solicitar fianza en su caso penal\n• Pregunte a su abogado defensor penal sobre consecuencias migratorias\n• Tiene derecho a hablar con un abogado de inmigración\n\n**Aprenda sobre audiencias de fianza:**",
      "portOfEntry": "**En un Puerto de Entrada (Aeropuerto/Frontera):**\n\n🛂 **Información Clave:**\n• La Oficina de Aduanas y Protección Fronteriza (CBP) tiene mayor autoridad en puertos de entrada que en otros contextos. Aplican reglas diferentes a las que rigen la aplicación interior.\n• El derecho a hablar con un abogado sigue aplicando.\n• Firmar documentos sin entenderlos completamente puede renunciar a derechos.\n\n📞 **Para Ciudadanos de EE.UU. y Residentes Permanentes:**\nNo se puede negar la entrada, aunque pueden ocurrir retrasos e interrogatorios adicionales.\n\n**Conecte con un abogado de inmigración inmediatamente:**",
      "result": "**Importante:** La ley de inmigración es compleja. Un abogado de inmigración con experiencia puede hacer una diferencia significativa en su caso.\n\n📍 **Encuentre abogados de inmigración verificados:**"
    },
    "rightsMenu": "¿Sobre qué tema de derechos le gustaría aprender?",
    "rightsInfo": "**Sus Derechos Constitucionales Clave:**\n\n🛡️ **Derecho a Permanecer en Silencio** (5ta Enmienda)\nNo puede ser obligado a testificar contra sí mismo. Todo lo que diga puede usarse en su contra en la corte.\n\n⚖️ **Derecho a un Abogado** (6ta Enmienda)\nTiene derecho a un abogado. Si no puede pagar uno, la corte le asignará un defensor público.\n\n📞 **Derecho a una Llamada Telefónica**\nLa mayoría de los estados permiten al menos una llamada después del registro para contactar a la familia o un abogado.\n\n📜 **Derecho a Conocer los Cargos**\nDebe ser informado de qué crímenes se le acusa.\n\n---\nPara información más detallada, visite nuestra página [Conozca sus Derechos](/rights-info).\n\n**¿Qué le gustaría hacer ahora?**",
    "processInfo": "**El Proceso de Justicia Penal:**\n\n**1. Arresto y Registro** (0-48 horas)\nEs llevado a custodia, le toman huellas y fotografías. Puede ser retenido hasta la lectura de cargos.\n\n**2. Lectura de Cargos** (24-72 horas después del arresto)\nPrimera comparecencia ante el tribunal donde se leen los cargos, usted declara y se fija la fianza.\n\n**3. Pre-Juicio** (Semanas a meses)\nDescubrimiento de evidencia, negociaciones de acuerdo y se presentan mociones.\n\n**4. Juicio** (Si no hay acuerdo)\nSe presenta evidencia ante un juez o jurado que decide la culpabilidad.\n\n**5. Sentencia** (Si es condenado)\nEl juez determina el castigo basándose en guías y circunstancias.\n\n**6. Apelación** (Opcional)\nPuede impugnar el veredicto o sentencia a través de tribunales superiores.\n\n---\nPara una guía completa, visite nuestra página [Proceso de Justicia Penal](/process).\n\n**¿Qué le gustaría hacer ahora?**",
    "resourcesCategoryMenu": "¿Qué tipo de recurso está buscando?",
    "resourcesMenu": "¿Qué tipo de recurso está buscando?",
    "lawsMenu": "¿Qué le gustaría buscar?",
    "enterZipPD": "Por favor ingrese su código postal para encontrar oficinas de Defensor Público cerca de usted:",
    "enterZipLegalAid": "Por favor ingrese su código postal para encontrar organizaciones de Asistencia Legal cerca de usted:",
    "invalidZip": "Por favor ingrese un código postal válido de 5 dígitos.",
    "noPDFound": "No encontré oficinas de Defensor Público cerca de {{zip}}. Intente con un código postal diferente o visite nuestra [página de Recursos](/diversion-programs) para más opciones.\n\n**¿En qué más puedo ayudarle?**",
    "noLegalAidFound": "No encontré organizaciones de Asistencia Legal cerca de {{zip}}. Intente con un código postal diferente o visite nuestra [página de Recursos](/diversion-programs) para más opciones.\n\n**¿En qué más puedo ayudarle?**",
    "pdResults": "Aquí están las oficinas de Defensor Público cerca de {{zip}}:\n\n{{results}}\n\n**¿En qué más puedo ayudarle?**",
    "legalAidResults": "Aquí están las organizaciones de Asistencia Legal cerca de {{zip}}:\n\n{{results}}\n\n**¿En qué más puedo ayudarle?**",
    "searchError": "Tuve problemas al buscar. Puede intentar de nuevo o explorar otras opciones.",
    "whatElse": "¿En qué más puedo ayudarle?",
    "exportedWhatElse": "Su PDF ha sido descargado.\n\n**¿En qué más puedo ayudarle?**",
    "followUpResponse": "Esa es una gran pregunta. Basándome en lo que me ha dicho, esto es lo que sugeriría...",
    "whatToDoNow": "**¿Qué le gustaría hacer ahora?**",
    "verifiedAgainst": "✓ Verificado con los estatutos penales de {{state}}",
    "verifiedGeneric": "✓ Verificado con los estatutos penales oficiales",
    "askFollowUpPrompt": "Ahora puede escribir cualquier pregunta adicional abajo.",
    "pathwayMenu": "¿Con qué le gustaría ayuda?",
    "lifeFamilyMenu": "Un caso legal afecta más que solo el tribunal. ¿En qué área necesita ayuda?",
    "resourcesDirectoryMenu": "Explore nuestra biblioteca completa de recursos. Seleccione una categoría:",
    "dirGetHelpMenu": "Obtener ayuda. Seleccione una herramienta:",
    "dirKnowRightsMenu": "Conozca sus derechos. Seleccione un tema:",
    "dirLegalSupportMenu": "Servicios de apoyo legal. Seleccione un recurso:",
    "dirLifeFamilyMenu": "Vida y Familia. Seleccione un área:",
    "dirReferenceMenu": "Referencia. Seleccione un recurso:",
    "dirAttorneyToolsMenu": "Herramientas para Abogados:",
    "concernsQuestionEarly": "Antes de revisar los cargos, ¿qué es lo que más le preocupa ahora mismo? Seleccione todas las que correspondan y continúe.",
    "helpingFamilyInfo": "**Ayudando a Alguien que Fue Arrestado**\n\nEsto es en lo que debe enfocarse en las próximas horas.\n\n**Encontrarlos:** Llame a la cárcel del condado o use un localizador de reclusos en línea. Necesitará su nombre legal completo y fecha de nacimiento.\n\n**Representación legal:** La oficina del defensor público en el condado donde fueron arrestados puede proporcionar representación gratuita para quienes califiquen. Es importante comunicarse antes de la audiencia de fianza.\n\n**La audiencia de fianza:** Las audiencias de fianza suelen ocurrir dentro de las 24 a 72 horas del arresto. Aquí es cuando se determinan las condiciones de libertad y los montos de fianza.\n\n**Llamadas desde la cárcel:** Las llamadas desde la cárcel son grabadas y pueden ser monitoreadas por los fiscales. Las declaraciones pueden ser citadas como prueba. Mantenga las llamadas breves y evite hablar del incidente.\n\nNuestra guía completa de Amigos y Familia cubre localizadores de reclusos, fianza, comunicación y más:",
    "first24HoursInfo": "**Las Primeras 24 Horas Tras el Arresto**\n\nLas decisiones tomadas en las primeras 24 horas suelen determinar el resto del caso.\n\n**Derecho a guardar silencio:** Invóquelo declarando claramente: \"Estoy invocando mi derecho a guardar silencio. Quiero un abogado.\" Una vez invocado, la policía está obligada a dejar de interrogarle.\n\n**En el fichaje:** El procesamiento estándar incluye fotografía, toma de huellas y una llamada telefónica.\n\n**Derecho a un abogado:** Las personas que no pueden pagar un abogado tienen derecho a uno designado por el tribunal.\n\n**Llamadas desde la cárcel:** Las llamadas son grabadas y pueden ser citadas y usadas en el tribunal.\n\n**Audiencia de fianza:** Suele ocurrir dentro de las 24 a 72 horas. Un juez determina las condiciones de libertad.\n\n**Lectura de cargos:** Se leen los cargos formales y se entra una declaración de culpabilidad.\n\n---\nLa guía completa recorre los 7 pasos: arresto, fichaje, llamada telefónica, fianza, abogado, lectura de cargos y libertad condicional/supervisión."
  },
  "replies": {
    "urgentYes": "Sí, necesito ayuda ahora mismo",
    "urgentNo": "No, tengo tiempo para hablar",
    "getHelp": "Ayuda con Mi Caso",
    "knowRights": "Conocer Mis Derechos",
    "findResources": "Encontrar Recursos",
    "legalAidResources": "Recursos y Apoyo de Asistencia Legal",
    "lifeSupportResources": "Apoyo de Vida (Trabajo, Finanzas, Salud Mental)",
    "personalizedGuidance": "Orientación Personalizada",
    "immigrationEnforcement": "Aplicación de Inmigración",
    "rightsInfo": "Info de Derechos",
    "resources": "Recursos",
    "lawsRecords": "Leyes y Documentos",
    "attorneyTools": "Herramientas para Abogados",
    "myRights": "Mis Derechos",
    "criminalJusticeProcess": "Proceso de Justicia Penal",
    "constitutionalRights": "Derechos Constitucionales",
    "justiceProcess": "Proceso Judicial",
    "searchSeizure": "Registro e Incautación",
    "helpingFamily": "Ayudar a la Familia",
    "legalGlossary": "Glosario Legal",
    "findPublicDefender": "Encontrar Defensor Público",
    "legalAidOrgs": "Orgs de Asistencia Legal",
    "diversionPrograms": "Programas de Desviación",
    "recordExpungement": "Eliminación de Antecedentes",
    "documentSummarizer": "Resumidor de Documentos",
    "courtRecords": "Búsqueda de Registros Judiciales",
    "statutesSearch": "Búsqueda de Estatutos",
    "documentLibrary": "Biblioteca de Documentos",
    "stageArrest": "Recién arrestado / bajo investigación",
    "stageArraignment": "Lectura de cargos próxima",
    "stagePretrial": "Procedimientos pre-juicio",
    "stageTrial": "Juicio programado/en curso",
    "stageSentencing": "Fase de sentencia",
    "stageUnsure": "No estoy seguro",
    "inCustody": "Sí, bajo custodia",
    "onBail": "Libre bajo fianza",
    "ownRecognizance": "Liberado bajo palabra",
    "notInCustody": "No bajo custodia",
    "hasAttorney": "Sí, tengo representación",
    "noAttorney": "No, necesito encontrar uno",
    "privilegeContinue": "Entiendo — agregar detalles",
    "privilegeSkip": "Obtener orientación sin detalles",
    "viewGuidance": "Ver Mi Orientación",
    "exportPdf": "Exportar como PDF",
    "saveGuidance": "Guardar Esta Orientación",
    "findPublicDefenderAction": "Encontrar un Defensor Público",
    "findLegalAidAction": "Encontrar Asistencia Legal Cerca",
    "askFollowUp": "Hacer una Pregunta Adicional",
    "moreOptions": "Explorar Otros Temas",
    "retry": "Intentar de Nuevo",
    "tryAgain": "Probar Otro Código Postal",
    "immUrgent": "Encuentro activo ahora mismo",
    "immPlanning": "Planificando/preparándome",
    "immDetained": "Ya detenido/en procedimientos",
    "immGeneralInfo": "Solo quiero información general",
    "immAtHome": "En casa",
    "immAtWork": "En el trabajo",
    "immInPublic": "En público / punto de control",
    "immMyself": "Para mí",
    "immFamily": "Mi familia",
    "immWorkplace": "Mi lugar de trabajo",
    "immIceDetention": "En detención de ICE",
    "immCountyJail": "En cárcel del condado con retención de inmigración",
    "immPortOfEntry": "En un puerto de entrada",
    "immFindAttorney": "Encontrar Abogado de Inmigración",
    "immDacaTps": "Información de DACA/TPS",
    "immFamilyPlanning": "Guía de Planificación Familiar",
    "immWorkplaceRaids": "Guía de Redadas en el Trabajo",
    "immBondHearings": "Info de Audiencias de Fianza",
    "immBackToHub": "Volver al Centro de Inmigración",
    "immGeneralHub": "Información General",
    "immSituationalGuides": "Guías Situacionales",
    "immKnowYourRights": "Conozca Sus Derechos",
    "immFindDetained": "Encontrar a una Persona Detenida",
    "immFindLawyer": "Encontrar un Abogado",
    "first24Hours": "Primeras 24 Horas",
    "caseRoadmap": "Mapa del Caso",
    "lifeFamilyNav": "Vida y Familia",
    "resourcesDirectory": "Explorar Recursos",
    "viewFirst24Hours": "Ver Guía Completa de las Primeras 24 Horas",
    "dirGetHelp": "Obtener Ayuda",
    "dirKnowRights": "Conocer Sus Derechos",
    "dirLegalSupport": "Servicios de Apoyo Legal",
    "dirLifeFamily": "Vida y Familia",
    "dirReference": "Referencia",
    "dirAttorneyTools": "Herramientas para Abogados",
    "dirCaseRoadmap": "Mapa del Caso",
    "dirAiChat": "Chat con IA",
    "dirDocumentSummarizer": "Resumidor de Documentos",
    "dirLetterGenerator": "Generador de Cartas",
    "dirFirst24HoursGuide": "Guía de las Primeras 24 Horas",
    "dirConstitutionalRights": "Derechos Constitucionales",
    "dirCaseTimeline": "Cronología del Caso",
    "dirFriendsFamily": "Amigos y Familia",
    "dirWarrants": "Órdenes de Arresto",
    "dirRightToCounsel": "Derecho a un Abogado",
    "dirMockQA": "Preguntas y Respuestas de Práctica",
    "dirPublicDefenders": "Defensores Públicos y Asistencia Legal",
    "dirDiversionPrograms": "Programas de Desviación",
    "dirRecordExpungement": "Eliminación de Antecedentes",
    "dirImmigrationHelp": "Ayuda de Inmigración",
    "dirSupportHub": "Centro de Vida y Familia (Todas las Áreas)",
    "dirEmployment": "Derechos Laborales",
    "dirHousing": "Vivienda",
    "dirFinances": "Finanzas y Beneficios",
    "dirFamilyCare": "Cuidado Familiar",
    "dirMentalHealth": "Salud Mental",
    "dirTransportation": "Transporte",
    "dirReentry": "Reinserción",
    "dirLegalGlossary": "Glosario Legal",
    "dirCourtLocator": "Localizador de Tribunales",
    "dirStatuteLookup": "Búsqueda de Estatutos",
    "dirDocumentLibrary": "Biblioteca de Documentos",
    "dirAttorneyPortal": "Portal para Abogados",
    "dirCourtRecords": "Registros Judiciales",
    "helpingFamilyMember": "Ayudando a alguien que fue arrestado",
    "viewFriendsFamily": "Ver Guía de Amigos y Familia"
  },
  "header": {
    "title": "Chat de Orientación Legal",
    "subtitle": "Privado y seguro"
  },
  "input": {
    "placeholder": "Haga una pregunta adicional...",
    "selectOption": "Seleccione una opción arriba para continuar",
    "answering": "Complete el paso actual para continuar",
    "descriptionPlaceholder": "Describa lo que pasó...",
    "concernsPlaceholder": "¿Qué es lo que más le preocupa de su situación?",
    "zipPlaceholder": "Ingrese su código postal de 5 dígitos..."
  },
  "voice": {
    "listening": "Escuchando...",
    "startListening": "Iniciar entrada de voz",
    "stopListening": "Detener escucha",
    "recordingHint": "Hable ahora... Toque el micrófono de nuevo cuando termine.",
    "notSupported": "Entrada de voz no compatible",
    "notSupportedDesc": "Su navegador no admite entrada de voz. Use un navegador moderno como Chrome, Edge o Safari.",
    "permissionDenied": "Acceso al micrófono denegado",
    "permissionDeniedDesc": "Permita el acceso al micrófono en la configuración de su navegador para usar la entrada de voz.",
    "networkError": "Entrada de voz no disponible",
    "networkErrorDesc": "El reconocimiento de voz requiere conexión a internet. Por favor escriba su mensaje.",
    "error": "Error de entrada de voz",
    "errorDesc": "Hubo un error con la entrada de voz. Intente de nuevo."
  },
  "footer": {
    "privacy": "Los registros de caso se guardan temporalmente en memoria y generalmente caducan en 6 horas"
  },
  "exitWarning": {
    "title": "Tiene orientación que no ha sido exportada",
    "description": "Su orientación se perderá si sale sin exportar."
  },
  "export": {
    "noData": "No hay orientación para exportar",
    "success": "PDF descargado exitosamente",
    "error": "Error al exportar PDF"
  },
  "stateSelector": {
    "placeholder": "Buscar su estado...",
    "noResults": "No se encontraron estados"
  },
  "chargeSelector": {
    "title": "Seleccionar Cargos",
    "selected": "seleccionado(s)",
    "available": "disponibles",
    "ohioCoverageNotice": "La lista de cargos de Ohio todavía se está completando. Es posible que falten muchos delitos. Si su cargo no aparece en la lista, no seleccione otro delito como sustituto.",
    "floridaCoverageNotice": "La lista de cargos de Florida todavía se está completando. Es posible que falten muchos delitos. Si su cargo no aparece en la lista, no seleccione otro delito como sustituto.",
    "searchPlaceholder": "Buscar todos los cargos...",
    "loading": "Cargando cargos...",
    "noResults": "No se encontraron cargos que coincidan con su búsqueda",
      "noCharges": "No hay cargos disponibles",
      "authorityUnavailable": "La autoridad vigente no está disponible. No se pueden seleccionar cargos hasta verificar la fuente oficial.",
    "selectAtLeast": "Seleccione al menos un cargo",
    "continue": "Continuar con {{count}} cargo(s)",
    "unavailableCharge": "{{name}} no está disponible",
    "provenance": {
      "show": "Ver detalles de la fuente actual",
      "hide": "Ocultar detalles de la fuente actual",
      "loading": "Cargando los detalles de la fuente actual…",
      "error": "No se pudieron cargar los detalles de la fuente actual. Inténtelo de nuevo.",
      "unavailable": "La fuente actual no está disponible. Este cargo no se puede seleccionar hasta que se restaure la autoridad vigente.",
      "unavailableShort": "No disponible",
      "officialTitle": "Título oficial",
      "citation": "Cita oficial",
      "currentness": "Vigencia",
      "current": "Vigente",
      "openSource": "Abrir fuente oficial",
      "opensNewTab": "se abre en una pestaña nueva",
      "retrieved": "Obtenido",
      "imported": "Manifiesto importado",
      "content": "Contenido de la fuente",
      "contentAvailable": "Disponible",
      "contentUnavailable": "No disponible",
      "hash": "Hash del contenido",
      "notAvailable": "No disponible",
      "unknownDate": "Desconocida",
      "present": "Actualidad"
    },
    "categories": {
      "all": "Todos",
      "felony": "Delito Grave",
      "misdemeanor": "Delito Menor",
      "infraction": "Infracción"
    },
    "allGroups": "Todos los tipos de delitos",
    "groups": {
      "All Groups": "Todos los tipos de delitos",
      "Violent Crimes": "Delitos Violentos",
      "Assault Crimes": "Delitos de Agresión",
      "Homicide Crimes": "Homicidios",
      "Sexual Offenses": "Delitos Sexuales",
      "Theft & Property": "Robo y Propiedad",
      "Burglary Crimes": "Allanamiento",
      "Robbery Crimes": "Robo con Violencia",
      "Drug Offenses": "Delitos de Drogas",
      "Weapons": "Armas",
      "Fraud": "Fraude",
      "Public Order": "Orden Público",
      "DUI & Traffic": "DUI y Tráfico",
      "Other": "Otros"
    }
  },
  "casePanel": {
    "title": "Información de su Caso",
    "state": "Estado",
    "charges": "Cargos",
    "stage": "Etapa",
    "custody": "Custodia",
    "attorney": "Abogado",
    "hasAttorney": "Sí",
    "noAttorney": "No",
    "urgentSituation": "Situación Urgente",
    "stages": {
      "arrest": "Investigación/Arresto",
      "arraignment": "Lectura de Cargos",
      "pretrial": "Pre-juicio",
      "trial": "Juicio",
      "sentencing": "Sentencia",
      "appeal": "Apelación",
      "unsure": "Desconocido"
    },
    "custody_status": {
      "yes": "Bajo Custodia",
      "bail": "Libre Bajo Fianza",
      "recognizance": "Bajo Palabra",
      "no": "No Bajo Custodia"
    }
  }
},
"exportWarning": {
  "title": "Importante: Antes de Exportar",
  "intro": "Este documento contiene detalles sobre su situación legal que usted proporcionó. Por favor tenga en cuenta:",
  "notLegalAdvice": "Esto no es asesoría legal",
  "notLegalAdviceDesc": "Es solo información legal general",
  "notPrivileged": "No está protegido por el privilegio abogado-cliente",
  "notPrivilegedDesc": "Los documentos que cree y comparta pueden ser solicitados por las partes contrarias en procedimientos legales",
  "shareWithAttorney": "Comparta solo con su abogado",
  "shareWithAttorneyDesc": "Si tiene un abogado, comparta esto primero con él antes que con cualquier otra persona",
  "recommendation": "Le recomendamos discutir esta orientación con un abogado licenciado antes de tomar cualquier acción.",
  "confirmButton": "Entiendo, Exportar PDF"
},
"attorneyPortal": {
  "hero": {
    "title": "Herramientas para Abogados",
    "subtitle": "Recursos y herramientas para abogados con licencia que representan clientes en asuntos penales e inmigratorios."
  },
  "disclaimer": "Estas herramientas están diseñadas para abogados con licencia. Las funciones de generación de documentos requieren certificación de membresía al colegio de abogados.",
  "comingSoon": "Próximamente",
  "documentGeneration": {
    "title": "Generación de Documentos",
    "description": "Redacción impulsada por IA para presentaciones penales e inmigratorias comunes. Genere mociones, avisos y otros documentos adaptados al caso de su cliente.",
    "feature1": "Mociones de Continuación, Descubrimiento, Reducción de Fianza",
    "feature2": "Presentaciones de tribunal de inmigración (EOIR-28, Memorandos de Fianza)",
    "feature3": "Formato específico por jurisdicción",
    "getStarted": "Comenzar",
    "button": "Próximamente"
  },
  "courtRecords": {
    "title": "Búsqueda de Registros Judiciales",
    "description": "Busque registros de tribunales federales a través de PACER y acceda a documentos gratuitos vía RECAP. Investigue historial de casos, entradas de expedientes y documentos presentados.",
    "feature1": "Integración PACER para tribunales federales",
    "feature2": "Acceso gratuito vía archivo RECAP",
    "feature3": "Búsqueda de expedientes y recuperación de documentos",
    "button": "Buscar Registros Judiciales"
  },
  "sharedResources": {
    "title": "Recursos Compartidos",
    "description": "Estos recursos están disponibles para todos y pueden ser útiles para su práctica.",
    "statutes": "Búsqueda de Estatutos",
    "statutesDesc": "Buscar leyes estatales y federales",
    "documents": "Biblioteca de Documentos",
    "documentsDesc": "Formularios y plantillas legales",
    "glossary": "Glosario Legal",
    "glossaryDesc": "Definiciones de términos legales",
    "courts": "Localizador de Tribunales",
    "courtsDesc": "Encontrar ubicaciones de tribunales"
  },
  "guidanceNote": {
    "title": "Orientación Personalizada",
    "description": "Nuestro chat de orientación impulsado por IA también está disponible para que los abogados comprendan rápidamente la situación de un cliente o investiguen derechos y procedimientos.",
    "button": "Obtener Orientación"
  },
  "verify": {
    "title": "Verificación de Abogado",
    "subtitle": "Por favor verifique su membresía al colegio de abogados para acceder a las herramientas de generación de documentos.",
    "backToPortal": "Volver al Portal de Abogados",
    "formTitle": "Verificación de Abogado",
    "formDescription": "Confirme las certificaciones requeridas para acceder a las herramientas de documentos para abogados.",
    "attestationsTitle": "Certificaciones Requeridas",
    "attestation1": "Soy un abogado con licencia en buena posición con mi colegio de abogados estatal, y estoy accediendo a estas herramientas en nombre de un cliente que represento.",
    "attestation2": "Estoy accediendo a estas herramientas en nombre de un cliente que represento.",
    "attestation3": "Entiendo que las protecciones del privilegio abogado-cliente dependen del uso adecuado de estas herramientas.",
    "privacyNotice": "Los registros de la sesión de abogado se guardan en memoria y normalmente caducan en 1 hora o al reiniciar. La retención de IA se explica en la Política de Privacidad.",
    "verifying": "Verificando...",
    "submit": "Verificar y Continuar"
  },
  "session": {
    "expiresIn": "La sesión expira en",
    "checking": "Verificando sesión...",
    "redirecting": "Redirigiendo a verificación..."
  },
  "documents": {
    "title": "Generación de Documentos",
    "subtitle": "Redacción de documentos impulsada por IA para asuntos penales e inmigratorios.",
    "barState": "Estado del Colegio",
    "criminal": "Penal",
    "immigration": "Inmigración",
    "sessionNote": "Su sesión terminará automáticamente después de 1 hora de inactividad.",
    "endSession": "Terminar Sesión",
    "comingSoonTitle": "No se encontraron plantillas",
    "criminalComingSoon": "Ninguna plantilla de derecho penal coincide con el filtro actual. Intente seleccionar una categoría diferente o borrar su búsqueda.",
    "immigrationComingSoon": "Ninguna plantilla de inmigración coincide con el filtro actual. Intente seleccionar una categoría diferente o borrar su búsqueda."
  },
  "playbooks": {
    "title": "Guías de Casos",
    "subtitle": "Hojas de ruta estratégicas etapa por etapa para la defensa penal e inmigratoria.",
    "feature1": "Hojas de ruta del caso por etapas",
    "feature2": "Defensa penal e inmigratoria",
    "feature3": "Variaciones por jurisdicción",
    "button": "Ver Guías"
  }
},
"attorney": {
  "playbooks": {
    "criminal": "Penal",
    "immigration": "Inmigración",
    "back": "Volver a Guías",
    "timeline": "Tiempo Típico",
    "difficulty": "Dificultad",
    "keyConsiderations": "Consideraciones Clave",
    "stage": "Etapa",
    "actions": "Acciones Clave",
    "templates": "Plantillas Relevantes",
    "clientGuidance": "Orientación al Cliente",
    "pitfalls": "Errores Comunes",
    "jurisdictionNotes": "Notas de Jurisdicción",
    "openTemplate": "Abrir Plantilla"
  }
},
  "first24Hours": {
    "title": "Sus Primeras 24 Horas",
    "subtitle": "Desde el arresto hasta su primera comparecencia ante el tribunal — las decisiones tomadas al inicio de un caso pueden tener consecuencias duraderas.",
    "nextStep": "Comience con el primer paso",
    "alert": "Una regla aplica a cada paso a continuación: No discuta los hechos de su caso con nadie excepto su abogado — ni con la policía, ni con familiares, ni con compañeros de celda, ni por teléfono de la cárcel.",
    "relatedGuides": "Guías relacionadas",
    "disclaimer": "Esta guía proporciona información legal general únicamente. No constituye asesoramiento legal y el uso de esta guía no crea una relación abogado-cliente. La información aquí no está protegida por el privilegio abogado-cliente. Las leyes y procedimientos varían según el estado. Consulte a un abogado autorizado sobre su situación específica.",
    "deepDiveTitle": "Profundice más",
    "deepDiveSubtitle": "Temas importantes que afectan cómo navegar las primeras 24 horas — haga clic en cualquier sección para expandir.",
    "accordion": {
      "counselTitle": "¿Cuándo comienza realmente su derecho a un abogado?",
      "counselIntro": "El derecho a un abogado en realidad comprende dos derechos separados bajo dos enmiendas diferentes, y entran en vigor en momentos distintos.",
      "counselFifthTitle": "Derecho de la Quinta Enmienda: durante el interrogatorio",
      "counselFifthBody": "Una solicitud clara de un abogado durante un interrogatorio bajo custodia exige que el interrogatorio se detenga. Por regla general, la policía no puede reanudarlo sin un abogado presente; hay excepciones, como cuando la persona inicia otra conversación y renuncia válidamente al derecho, o tras una interrupción de la custodia que cumpla los requisitos legales. Las personas que no pueden pagar un abogado pueden recibir uno designado por el tribunal en los casos penales que cumplan los requisitos. La elegibilidad y el procedimiento de designación dependen del cargo y la jurisdicción. Miranda también contempla un abogado antes del interrogatorio bajo custodia para quien no puede pagarlo y desea asistencia; las autoridades pueden optar por no interrogar.",
      "counselSixthTitle": "Derecho de la Sexta Enmienda: en procedimientos formales",
      "counselSixthBody": "Las garantías Miranda durante un interrogatorio bajo custodia incluyen el derecho a guardar silencio y a solicitar un abogado; estas protecciones no dependen de que se hayan presentado cargos formales. El derecho a un abogado de la Sexta Enmienda comienza cuando se inicia el proceso penal formal, no por el solo hecho del arresto. Esto incluye una comparecencia inicial ante un juez en la que se informa de la acusación y se restringe la libertad, incluso antes de una acusación formal por un gran jurado o de la audiencia formal de lectura de cargos.",
      "counselGapTitle": "Interrogatorio y proceso formal",
      "counselGapBody": "Las garantías Miranda se refieren al interrogatorio bajo custodia. El derecho de la Sexta Enmienda se refiere al proceso penal formal y puede activarse en una comparecencia judicial inicial, antes de una acusación por gran jurado o una audiencia formal de lectura de cargos. Las etiquetas de arresto y fichaje no determinan por sí solas qué protecciones se aplican.",
      "counselGapWarning": "La activación del derecho no significa que haya un abogado presente de inmediato. La designación debe hacerse a tiempo para permitir una representación adecuada en las etapas críticas.",
      "probationTitle": "Si está en libertad condicional o en libertad supervisada",
      "probationAlert": "Si está en libertad condicional o supervisada, un nuevo arresto es una situación más seria. No solo enfrenta nuevos cargos — probablemente también enfrenta un procedimiento de violación de su supervisión. Los dos procesos corren en paralelo.",
      "probationImmediateTitle": "Qué sucede de inmediato",
      "probationRightsTitle": "Derechos que aún se aplican",
      "probationWhatToDoTitle": "Qué hacer primero",
      "firstAppearanceTitle": "Su primera comparecencia ante el magistrado: qué esperar",
      "firstAppearanceIntro": "Antes de su lectura formal de cargos, la mayoría de los estados requieren una breve primera comparecencia ante un magistrado — generalmente dentro de las 24 a 48 horas del arresto.",
      "firstAppearanceDecidesTitle": "Qué decide el magistrado",
      "firstAppearanceNotTitle": "Lo que el magistrado NO decide",
      "firstAppearanceNotBody": "Culpabilidad o inocencia. Esto no es un juicio abreviado. No se le pedirá que explique lo que ocurrió, y no debe ofrecer información voluntariamente.",
      "firstAppearanceHowTitle": "Qué hacer en su primera comparecencia",
      "counselVariationsTitle": "Cómo varía según el estado",
      "counselCtaButton": "Guía completa sobre el derecho a un abogado",
      "probationImmediate1": "Se puede imponer una retención por libertad condicional o supervisada — lo que significa que incluso si paga la fianza por los nuevos cargos, puede permanecer detenido por la infracción.",
      "probationImmediate2": "Su oficial de libertad condicional o supervisada será notificado — generalmente pocas horas después de que su arresto aparezca en el sistema.",
      "probationImmediate3": "Solo el arresto puede desencadenar una violación — incluso si nunca es condenado por el nuevo cargo. El estándar de prueba para una audiencia de violación (preponderancia de la evidencia) es mucho más bajo que para una condena penal.",
      "probationRights1": "Tiene derecho a guardar silencio sobre los nuevos cargos. Ejerza ese derecho.",
      "probationRights2": "Tiene derecho a una audiencia de revocación antes de que se revoque formalmente su supervisión. Esto debe incluir aviso escrito de la presunta violación, divulgación de las pruebas en su contra, la oportunidad de ser escuchado y un oficial de audiencia neutral.",
      "probationRights3": "Tiene derecho a asesoramiento legal en una audiencia de revocación si la revocación puede resultar en encarcelamiento — lo que generalmente ocurre.",
      "probationStep1": "Informe a su abogado sobre su situación de supervisión de inmediato — esto afecta la estrategia tanto para el nuevo caso como para el procedimiento de violación.",
      "probationStep2": "No intente contactar a su oficial de libertad condicional directamente sin orientación de su abogado. Las declaraciones a su oficial pueden no estar protegidas.",
      "probationStep3": "Pregúntele específicamente a su abogado: ¿la fianza del nuevo caso me pondrá en libertad, o existe una retención separada por supervisión? ¿Es el mismo abogado o necesito dos?",
      "probationStep4": "Verifique si los términos de su libertad condicional requieren que se reporte a sí mismo. Su abogado puede ayudarle a decidir si debe hacerlo y cómo.",
      "probationDisclaimer": "Los resultados de las violaciones varían ampliamente según la jurisdicción, la naturaleza del nuevo delito, su historial de supervisión y la discreción de su oficial. Un abogado que comprenda ambos procesos es esencial.",
      "firstAppearanceDecides1": "Identidad: confirmar que usted es la persona nombrada en el informe de arresto",
      "firstAppearanceDecides2": "Causa probable: en algunas jurisdicciones, si había una base legal para el arresto",
      "firstAppearanceDecides3": "Condiciones de libertad bajo fianza: establecer o negar la fianza, a menudo sin una audiencia completa (eso viene después)",
      "firstAppearanceDecides4": "Derecho a asesoramiento legal: informarle sobre su derecho a un abogado y designarle uno si califica",
      "firstAppearanceVariationsTitle": "Cómo funciona según la jurisdicción",
      "firstAppearanceHow1": "Diga su nombre. Confirme su identidad. Nada más a menos que su abogado le indique lo contrario.",
      "firstAppearanceHow2": "Si no tiene abogado, solicite un defensor público de inmediato. El magistrado está obligado a informarle sobre este derecho y facilitar su designación.",
      "firstAppearanceHow3": "Si le preguntan sobre la fianza, mencione brevemente sus vínculos comunitarios (familia, trabajo, residencia). No hable de los cargos.",
      "firstAppearanceHow4": "Si está en libertad condicional o supervisada, su abogado debe saberlo antes de esta audiencia. Esto afecta el cálculo de la fianza.",
      "counselStateCA": "La policía debe dejar de interrogar inmediatamente ante cualquier invocación. CA también exige la lectura de cargos dentro de las 48 horas posteriores al arresto (excl. fines de semana/días festivos). Tras la sentencia Humphrey (2021): los tribunales deben considerar su capacidad de pago antes de fijar una fianza en efectivo.",
      "counselStateNY": "Los tribunales de NY interpretan el derecho a un abogado de forma amplia. Una vez que contrata o solicita un abogado, la policía debe contactar a ese abogado antes de interrogarle — más protección que la ley federal.",
      "counselStateTX": "En Texas, el derecho de la Sexta Enmienda se activa en la comparecencia ante un magistrado del artículo 15.17, cuando se explica la acusación y se restringe la libertad, si no se había activado antes. No espera a una audiencia posterior de lectura de cargos. La activación del derecho y el momento de designar abogado son cuestiones distintas.",
      "counselStateFL": "Primera comparecencia ante un magistrado dentro de las 24 horas para una audiencia de primera comparecencia. La lectura de cargos suele ocurrir entre 21 y 33 días después de la presentación.",
      "counselStateFed": "Debe comparecer ante un magistrado 'sin demoras innecesarias' — los tribunales lo interpretan como dentro de las 48 horas. Las reglas federales se aplican estrictamente.",
      "firstAppearanceStateCA": "La primera comparecencia es típicamente dentro de las 48 horas (excl. fines de semana/días festivos). Tras la sentencia Humphrey (2021): los tribunales deben considerar su capacidad de pago antes de fijar una fianza.",
      "firstAppearanceStateNY": "La lectura de cargos sirve como primera comparecencia en NY — típicamente dentro de las 24 horas en NYC, 24–48 horas en el resto del estado. Reforma de fianzas (2020): la mayoría de delitos menores y muchos delitos graves no violentos no requieren fianza.",
      "firstAppearanceStateTX": "La magistración debe ocurrir dentro de las 48 horas. Un magistrado fija la fianza inicial según los factores legales (Tex. Code Crim. Proc. Art. 17.15).",
      "firstAppearanceStateFL": "Primera comparecencia ante un juez de condado dentro de las 24 horas. El juez debe informarle de los cargos, fijar la fianza y designar un abogado.",
      "firstAppearanceStateFed": "Comparecencia inicial ante un juez magistrado federal 'sin demoras innecesarias' — los tribunales lo interpretan como dentro de las 48 horas."
    },
    "phoneCall": {
      "warningTitle": "Las llamadas ordinarias desde la cárcel pueden grabarse.",
      "warningBody": reviewedRightsCopy.callsDetail,
      "scriptTitle": "Guión de ejemplo para su primera llamada:",
      "neverSayTitle": "Lo que nunca debe decir — en ninguna llamada de cárcel",
      "neverSay": {
        "factsTitle": "Hechos sobre el incidente",
        "factsDetail": "«No lo hice», «No estaba allí», «Fue en defensa propia» — todo esto abre la puerta a contrainterrogatorios y puede ser malinterpretado.",
        "alibiTitle": "Información de coartada",
        "alibiDetail": "No diga dónde estaba ni con quién. Comparta eso solo con su abogado.",
        "codefTitle": "Otras personas involucradas",
        "codefDetail": "No mencione coacusados, testigos ni ninguna otra persona que pudiera haber estado presente.",
        "evidenceTitle": "Evidencia",
        "evidenceDetail": "No pida a nadie que encuentre, mueva o guarde ningún artículo relacionado con el incidente.",
        "victimTitle": "Contacto con la supuesta víctima",
        "victimDetail": "Nunca pida a alguien que transmita un mensaje, disculpa o explicación a la supuesta víctima o su familia.",
        "frustrationTitle": "Frustración con el caso",
        "frustrationDetail": "«La policía mintió», «No tienen pruebas reales» — los fiscales pueden usar esto para establecer conciencia de culpabilidad."
      }
    },
    "facilityLookup": {
      "title": "Encuentre a quién llamar: localice a una persona detenida",
      "subtitle": "Ingrese un código postal para encontrar el localizador oficial de presos de su condado, o seleccione un estado.",
      "zipPlaceholder": "Ingrese el código postal (ej. 90001)",
      "zipLabel": "Código postal",
      "countyFound": "Condado encontrado:",
      "goToLocator": "Ir al localizador de presos",
      "stateSelect": "O seleccione un estado",
      "stateGoButton": "Ir al localizador estatal",
      "fallbackNote": "¿No lo encuentra? Llame directamente a la oficina del alguacil del condado o busque «[nombre del condado] alguacil búsqueda de presos».",
      "zipNotFound": "Este código postal no está en nuestra base de datos. Seleccione un estado a continuación o llame directamente al alguacil del condado.",
      "urlNote": "Nota",
      "statewideLocatorSuffix": "localizador estatal de presos (VINELink)",
      "countyLocatorSuffix": "localizador de presos"
    },
    "juvenile": {
      "title": "Si la persona arrestada tiene menos de 18 años",
      "intro": "El sistema de justicia juvenil funciona de manera diferente en aspectos importantes:",
      "bullet1": "Algunos estados exigen que la policía notifique a un padre o tutor cuando detiene a un menor, pero no es obligatorio en todas partes. Si es menor de edad, puede pedir de inmediato que contacten a su padre, madre o tutor. Su presencia puede ayudar, pero la obligación de esperar depende de la ley y las circunstancias. Pedir a un familiar no equivale a pedir un abogado.",
      "bullet2": "Puede ser detenido en un centro juvenil en lugar de una cárcel de adultos, según los cargos y su edad.",
      "bullet3": "El tribunal juvenil es independiente del tribunal penal para adultos. El proceso, los derechos y los resultados difieren significativamente.",
      "bullet4": "No renuncie a sus derechos. Los menores son especialmente vulnerables durante los interrogatorios. Invoque su derecho a guardar silencio y pida a sus padres y un abogado antes de responder cualquier pregunta.",
      "bullet5": "Si los cargos son graves, los fiscales pueden buscar juzgarle como adulto. Su abogado debe luchar contra esto."
    },
    "links": {
      "rightToCounsel": "Derecho a un Abogado",
      "warrants": "Aprenda sobre las Órdenes de Arresto",
      "howBailWorks": "Cómo Funciona la Fianza",
      "fullCounselGuide": "Guía Completa sobre el Derecho a un Abogado",
      "caseTimeline": "Cronología Completa del Caso",
      "getGuidance": "Obtener Orientación Personalizada",
      "findDefender": "Encontrar un Defensor Público",
      "courtLogistics": "Logística del Tribunal y Apoyo Legal",
      "lifeSupport": "Apoyo para la Vida"
    },
    "script": {
      "line1": "«Hola, soy yo. Estoy bien, pero me han arrestado.»",
      "line2": "«Estoy en [nombre del centro]. Mi número de reserva es [número].»",
      "line3": "«Me han acusado de [cargo, si se sabe].»",
      "line4": "«Necesito que busques un abogado. Si el costo es un problema, llama a la oficina del defensor público de [condado] para preguntar sobre el proceso de nombramiento — el juez asigna el abogado en la primera comparecencia, no la oficina.»",
      "line5": "«No hables con la policía ni con ningún detective hasta que haya un abogado involucrado. No puedo decir nada más ahora mismo.»",
      "line6": "«Te quiero. Estaré bien. Ve a hacer esas llamadas.»"
    },
    "tagline": "Comience su defensa aquí",
    "calmIntro": "Está en el lugar correcto. Lo más importante ahora mismo: no diga nada a la policía y haga una sola llamada a un familiar o abogado. Todo lo demás en esta página explica qué sigue.",
    "stageSelector": {
      "prompt": "¿En qué situación se encuentra ahora?",
      "detail": "Elija su situación y resaltaremos los pasos más importantes para usted. Puede leer todo de todos modos.",
      "custody": "Aún bajo custodia",
      "custodyDesc": "Recién arrestado, aún no liberado",
      "released": "Liberado bajo fianza o en libertad",
      "releasedDesc": "Fuera, esperando una fecha en el tribunal",
      "arraignment": "Comparecencia próxima",
      "arraignmentDesc": "Lectura de cargos en los próximos días",
      "priorityLabel": "Prioridad para su situación",
      "clear": "Mostrar todos los pasos por igual",
      "preArrestNote": "¿Aún no ha sido arrestado? Vea a continuación qué hacer si la policía quiere hablar con usted."
    },
    "guidanceCta": {
      "title": "¿Desea orientación para su situación específica?",
      "body": "Una vez que comprenda el proceso, esta herramienta puede explicarle qué esperar según sus cargos y estado.",
      "button": "Obtener orientación para su caso"
    },
    "familyCallout": {
      "title": "¿Está aquí para ayudar a un familiar?",
      "task1": "Averigüe dónde está detenido",
      "task2": "Ayudarles a obtener representación legal — abogado privado o solicitar abogado de oficio en la primera comparecencia",
      "task3": "Aprenda qué decir — y qué no decir — en las llamadas desde la cárcel",
      "fullGuide": "Guía completa para familias",
      "jailCallGuide": "Guía de llamadas desde la cárcel",
      "findDefender": "Encontrar oficinas de defensores públicos"
    },
    "beforeArrest": {
      "heading": "Antes de Ser Arrestado",
      "subheading": "Si la policía quiere hablar con usted, está bajo investigación o sabe que existe una orden de arresto — lea esto primero.",
      "policeWantToTalkTitle": "La policía quiere interrogarlo",
      "policeWantToTalkC1Title": "Entrevistas Voluntarias",
      "policeWantToTalkC1": "En la mayoría de los estados generalmente no está obligado a responder preguntas policiales más allá de identificarse. Acceder a una entrevista voluntaria — incluso una descrita como rutinaria — crea un registro que puede usarse en procedimientos futuros.",
      "policeWantToTalkC2Title": "Invocar Sus Derechos",
      "policeWantToTalkC2": "Puede invocar su derecho a guardar silencio diciendo: 'Quisiera un abogado antes de hablar con usted.' La policía debe dejar de interrogarle una vez que lo diga claramente.",
      "policeWantToTalkC3Title": "Si Decide Hablar",
      "policeWantToTalkC3": "Si decide hablar con los investigadores, consultar previamente con un abogado que conozca su situación generalmente produce mejores resultados.",
      "policeWantToTalkContext": "En la mayoría de los estados no está obligado a responder preguntas más allá de identificarse. Muchas personas que hablan con la policía para «aclarar las cosas» proporcionan involuntariamente exactamente lo que los investigadores necesitan.",
      "policeWantToTalkDo1": "Diga: «Quisiera hablar con un abogado antes de responder preguntas.» Luego, guarde silencio.",
      "policeWantToTalkDo2": "Llame a un abogado de defensa penal antes de cualquier entrevista voluntaria, aunque la describan como rutinaria.",
      "policeWantToTalkDo3": "Manténgase calmado y cortés mientras ejerce sus derechos.",
      "policeWantToTalkDont1": "No explique, no dé contexto ni intente ayudar a los investigadores. Todo queda registrado.",
      "policeWantToTalkDont2": "No acepte una entrevista voluntaria en la comisaría, aunque le digan que no es sospechoso.",
      "policeWantToTalkDont3": "No asuma que guardar silencio lo hace parecer culpable. No es así — y es su derecho.",
      "targetLetterTitle": "Recibió una carta de objetivo o cree que está bajo investigación",
      "targetLetterC1Title": "Qué Significa",
      "targetLetterC1": "Una carta de objetivo significa que un gran jurado lo investiga como posible acusado. Existen opciones legales en esta etapa que pueden no estar disponibles después de presentarse los cargos — el momento importa.",
      "targetLetterC2Title": "Declaraciones",
      "targetLetterC2": "Las declaraciones hechas a fiscales o investigadores pasan a formar parte del registro oficial y pueden usarse en cualquier proceso judicial futuro.",
      "targetLetterC3Title": "Destrucción de Documentos",
      "targetLetterC3": "Eliminar o destruir materiales relacionados con la investigación — incluso de manera informal — puede cargarse como obstrucción a la justicia, separadamente del asunto de fondo.",
      "targetLetterContext": "Una carta de objetivo significa que un gran jurado lo investiga como posible acusado. Tiene más opciones ahora que después de que se presenten los cargos, pero la ventana se está cerrando.",
      "targetLetterDo1": "Contacte a un abogado de defensa penal de inmediato. No espere.",
      "targetLetterDo2": "Deje de hablar sobre el asunto con cualquier persona: amigos, familiares o colegas.",
      "targetLetterDont1": "No contacte directamente al fiscal o a los investigadores.",
      "targetLetterDont2": "No destruya ni elimine nada relacionado con la investigación — eso puede cargarse por separado como obstrucción.",
      "targetLetterDont3": "No asuma que contratar a un abogado lo hace parecer culpable. Es su derecho y su mejor protección.",
      "warrantTitle": "Existe una orden de arresto en su contra",
      "warrantC1Title": "Quedan Opciones",
      "warrantC1": "Si sabe que existe una orden de arresto, aún quedan opciones legales. Un abogado puede organizar a veces una entrega coordinada que permita una audiencia de fianza el mismo día — generalmente un mejor resultado que un arresto inesperado.",
      "warrantC2Title": "Evasión",
      "warrantC2": "Continuar evadiendo una orden de arresto activa generalmente resulta en cargos adicionales y dificulta la obtención de fianza cuando finalmente ocurre el arresto.",
      "warrantC3Title": "Investigar Primero",
      "warrantC3": "La naturaleza de los cargos, el tribunal que emitió la orden y el monto probable de la fianza son aspectos que un abogado puede investigar antes de la entrega — lo que puede afectar significativamente cómo se desarrolla el proceso.",
      "warrantContext": "Si sabe que existe una orden de arresto, todavía tiene opciones. Entregarse en sus propios términos — con un abogado — generalmente produce mejores resultados que ser arrestado inesperadamente.",
      "warrantDo1": "Contacte a un abogado de defensa penal antes de hacer cualquier cosa.",
      "warrantDo2": "Pida a su abogado que organice una entrega coordinada. Esto a menudo permite argumentar una fianza el mismo día.",
      "warrantDo3": "Reúna información: cuáles son los cargos, qué tribunal emitió la orden, qué fianza es probable.",
      "warrantDont1": "No huya ni evada la orden. Complica los cargos y dificulta mucho más la fianza.",
      "warrantDont2": "No vaya a la comisaría solo sin un abogado.",
      "warrantDont3": "No hable sobre el asunto subyacente con nadie hasta tener asesoría legal.",
      "detainedTitle": "Lo están deteniendo pero aún no lo han arrestado",
      "detainedC1Title": "Detención vs. Arresto",
      "detainedC1": "La detención es diferente al arresto. Preguntar '¿Soy libre de irme?' establece cuál de los dos ocurre. Si la respuesta es sí, puede retirarse con calma. Si es no, está siendo detenido y puede invocar su derecho a guardar silencio.",
      "detainedC2Title": "Derecho al Silencio",
      "detainedC2": "No está obligado a responder preguntas sobre su paradero, con quién estaba o qué hacía. Esto aplica durante la detención así como durante el arresto.",
      "detainedC3Title": "Resistencia Física",
      "detainedC3": "Resistirse físicamente a un control o detención — incluso uno que crea ilegal — conlleva sus propias consecuencias legales. El mecanismo apropiado es el recurso judicial.",
      "detainedContext": "La detención no es un arresto. Tiene derechos en ambas situaciones, pero funcionan de manera diferente.",
      "detainedDo1": "Pregunte claramente: «¿Soy libre de irme?» Si la respuesta es sí, retírese con calma.",
      "detainedDo2": "Si no es libre de irse: «Estoy invocando mi derecho a guardar silencio» y «Quiero un abogado».",
      "detainedDo3": "Cumpla físicamente con las órdenes legales. No se resista — impugne la detención en el tribunal después.",
      "detainedDont1": "No responda preguntas sobre su paradero, con quién estaba ni qué hacía.",
      "detainedDont2": "No autorice un registro de su persona, vehículo o pertenencias.",
      "detainedDont3": "No se resista físicamente, aunque crea que la detención es ilegal.",
      "probationParoleTitle": "Ya está en libertad condicional o supervisión",
      "probationParoleC1Title": "Dos Procedimientos",
      "probationParoleC1": "Un nuevo arresto mientras está en libertad condicional o supervisión normalmente activa dos procedimientos paralelos: los nuevos cargos y un proceso de violación separado. Estos corren simultáneamente y pueden ser en tribunales diferentes.",
      "probationParoleC2Title": "Orden de Supervisión",
      "probationParoleC2": "Una orden de supervisión puede mantenerle en custodia incluso después de que se fije fianza por los nuevos cargos — son dos órdenes separadas que requieren resolución independiente.",
      "probationParoleC3Title": "Estándar de Violación",
      "probationParoleC3": "Un arresto solo puede activar una audiencia de violación — no se requiere condena por los nuevos cargos. El estándar de prueba en una audiencia de violación es más bajo que en un juicio penal.",
      "probationParoleC4Title": "Declaraciones al Oficial",
      "probationParoleC4": "Las declaraciones a un oficial de libertad condicional o supervisión pueden no tener las mismas protecciones legales que las declaraciones a la policía. Se debe buscar orientación de un abogado antes de cualquier comunicación con su oficial.",
      "probationParoleDo1": "Dígale a su abogado de inmediato que está en libertad condicional. Esto cambia la estrategia para los nuevos cargos y para el proceso de violación por separado.",
      "probationParoleDo2": "Pregúntele a su abogado si una orden de supervisión podría mantenerlo detenido aunque se fije una fianza por los nuevos cargos. Son dos órdenes distintas y deben resolverse por separado.",
      "probationParoleDo3": "Verifique si sus condiciones de supervisión requieren reportar un nuevo arresto. Su abogado puede ayudarle a decidir si y cómo responder.",
      "probationParoleDont1": "No hable con su oficial de libertad condicional sin que su abogado esté presente. Las declaraciones al oficial pueden no tener las mismas protecciones legales que las declaraciones a la policía.",
      "probationParoleDont2": "No asuma que se necesita una condena para iniciar un proceso de revocación. Un arresto solo puede comenzar ese proceso, y el estándar de prueba es mucho más bajo que en un juicio penal.",
      "probationParoleDont3": "No contacte a su oficial de supervisión directamente. Toda comunicación debe pasar por su abogado."
    },
    "steps": {
      "step1": {
        "title": "En el Momento del Arresto",
        "timeframe": "De inmediato",
        "context": "La policía le está deteniendo. Sus derechos existen ahora mismo, pero solo le protegen si los ejerce.",
        "c1Title": "Invocar Sus Derechos",
        "c1": "Para invocar su derecho a guardar silencio, diga claramente: «Estoy invocando mi derecho a guardar silencio.» Para solicitar un abogado, diga: «Quiero un abogado.» Una vez que lo diga claramente, la policía está obligada a dejar de interrogarle.",
        "c2Title": "Cumplimiento Físico",
        "c2": "Resistirse físicamente a un arresto — incluso uno que crea ilegal — conlleva cargos penales adicionales bajo las leyes de la mayoría de los estados. La forma de impugnar un arresto ilegal es a través de los tribunales después del hecho, no en el lugar.",
        "c3Title": "Consentimiento para Registro",
        "c3": "Consentir un registro de su persona, vehículo o domicilio no es obligatorio en la mayoría de situaciones. Puede declarar: «No consiento este registro.»",
        "c4Title": "Declaraciones a la Policía",
        "c4": "Todo lo que diga a la policía desde el momento del arresto puede usarse como prueba. Las declaraciones destinadas a explicar o aclarar la situación a menudo complican el caso en lugar de resolverlo. Guardar silencio no es una admisión de culpabilidad.",
        "c5Title": "Anotar Detalles",
        "c5": "Anote lo que pueda — números de placa, nombres de agentes, testigos presentes y el lugar. Esta información puede ser útil para su abogado.",
        "c6Title": "Entre el Arresto y el Fichaje",
        "c6": "Antes del fichaje, una persona puede estar retenida en una patrulla, un área de detención o una sala de entrevistas. Por regla general, se requieren advertencias Miranda antes del interrogatorio bajo custodia, incluso antes del fichaje. Una conversación informal puede constituir interrogatorio si la policía debería saber que probablemente provocará una respuesta incriminatoria. Las declaraciones espontáneas pueden usarse como prueba incluso sin advertencias.",
        "do1": "Para invocar su derecho a guardar silencio, diga claramente: «Estoy invocando mi derecho a guardar silencio». Para solicitar un abogado, diga: «Quiero un abogado». Una vez que lo diga claramente, la policía está obligada a dejar de interrogarle.",
        "do2": "Cumpla físicamente. No se resista, aunque crea que el arresto es ilegal.",
        "do3": "Trate de recordar los números de placa, nombres de los agentes y todo lo que ocurra.",
        "dont1": "No intente explicar, justificar o «aclarar las cosas». Todo lo que diga puede ser usado en su contra.",
        "dont2": "No autorice ningún registro de su persona, vehículo o domicilio.",
        "dont3": "No discuta sobre la legalidad del arresto. Ese es el trabajo de su abogado.",
        "note": "La Quinta Enmienda protege contra la autoincriminación forzada. No necesita esperar las advertencias Miranda para solicitar un abogado. El derecho a un abogado de la Sexta Enmienda comienza cuando se inicia el proceso penal formal, no por el solo hecho del arresto. Esto incluye una comparecencia inicial ante un juez en la que se informa de la acusación y se restringe la libertad, incluso antes de una acusación formal por un gran jurado o de la audiencia formal de lectura de cargos. Tenga en cuenta que una orden de arresto no otorga a los agentes el derecho a registrar su domicilio."
      },
      "step2": {
        "title": "Fichaje (Booking)",
        "timeframe": "Dentro de pocas horas tras el arresto",
        "context": "Será trasladado a una comisaría o cárcel para el procesamiento: huellas dactilares, fotografías, inventario de pertenencias personales e ingreso de los cargos en el sistema.",
        "do1": "Coopere con el proceso mecánico de fichaje (huellas dactilares, fotos, pertenencias).",
        "do2": "Anote el nombre del centro, su número de fichaje y los cargos. Necesitará esta información.",
        "do3": "Pregunte cómo puede enterarse su familia de dónde está detenido y cómo pueden contactarle.",
        "do4": "Si toma medicación o tiene algún problema de salud, informe al personal de fichaje POR ESCRITO de inmediato y pida hablar con el personal médico. Los centros de detención están legalmente obligados a proporcionar medicación esencial. Documente cada solicitud.",
        "do5": reviewedRightsCopy.phoneShort,
        "do6": "Si no habla inglés con fluidez, diga claramente «Necesito un intérprete». Tiene derecho a uno sin costo alguno.",
        "do7": "Invoque su derecho a guardar silencio para cualquier cosa que vaya más allá de su nombre y fecha de nacimiento. Las preguntas de ingreso («¿dónde estaba anoche?») son interrogación.",
        "dont1": "No hable de su caso con nadie: otros detenidos, funcionarios de admisión o personal carcelario.",
        "dont2": "No firme nada que no entienda. Puede preguntar para qué sirve un formulario.",
        "dont3": "No asuma que el personal de fichaje es neutral. Todo queda documentado.",
        "dont4": "No responda preguntas sobre el incidente, su paradero o cualquier otra persona involucrada, aunque parezcan rutinarias o no relacionadas con el delito.",
        "dont5": "No autorice hisopos de ADN, registros adicionales ni interrogatorios más allá del proceso mecánico de fichaje sin pedir primero hablar con su abogado.",
        "c1Title": "El Proceso de Fichaje",
        "c1": "El fichaje incluye huellas dactilares, fotografías, inventario de pertenencias y el registro formal de los cargos. Cooperar con el proceso de fichaje es un requisito legal.",
        "c2Title": "Llamada Telefónica",
        "c2": reviewedRightsCopy.californiaDetail,
        "c3Title": "Necesidades Médicas",
        "c3": "Si toma medicación o tiene una condición médica, informe al personal de fichaje por escrito de inmediato. Las cárceles están legalmente obligadas a proporcionar medicación esencial — documente cada solicitud.",
        "c4Title": "El Papeleo de la Acusación",
        "c4": "El papeleo del fichaje nombra a la oficina que presentó los cargos — consulte el encabezado. Anote el nombre de la oficina fiscal y los cargos exactos tal como aparecen escritos. No es el mismo que el departamento de policía.",
        "c5Title": "Preguntas en el Fichaje",
        "c5": "Las preguntas sobre el incidente o su paradero formuladas durante el fichaje están relacionadas con el caso. Todo lo que diga sobre el caso en esta etapa puede usarse como prueba.",
        "propertyNote": "Antes o durante el fichaje, intente anotar todo lo que le fue confiscado: teléfono, billetera, identificación, llaves y cualquier efectivo. Sus pertenencias se guardan en la unidad de evidencias de la estación policial donde fue arrestado, no en la cárcel. La sección de <1>Apoyo Legal y de la Corte</1> de nuestra guía de Apoyo para la Vida explica exactamente cómo recuperarlas.",
        "prosecutorNote": "Cada documento que reciba durante el fichaje lleva el nombre de la oficina que presentó los cargos — revise el encabezado. No es el departamento de policía. Puede decir 'Fiscalía del Distrito,' 'Procurador Municipal' o 'Fiscal Federal.' Anote el nombre y dígselo a su abogado de inmediato. Es una de las primeras cosas que necesita saber."
      },
      "step3": {
        "title": "Su Primera Llamada Telefónica",
        "timeframe": "Durante o poco después del fichaje",
        "context": reviewedRightsCopy.phoneDetail,
        "do1": "Pregunte cómo contactar a su abogado. Un familiar o amigo de confianza también puede ayudarle a localizar un abogado si no logra comunicarse directamente.",
        "do2": "Dígales: (1) el nombre del centro, (2) su número de fichaje, (3) los cargos si los conoce, (4) pídales que busquen un abogado privado, o si el costo es un problema, que llamen a la oficina del defensor público del condado donde fue arrestado para preguntar sobre el proceso de nombramiento.",
        "do3": "Mantenga la llamada corta y práctica. Las llamadas más largas suponen más material grabado.",
        "do4": "Pida a su familia que anote todo y comience a buscar ayuda legal de inmediato.",
        "do5": "Para llamadas posteriores: limítese a asuntos prácticos: fechas de audiencia, comisaría, novedades sobre asesoramiento legal, bienestar familiar.",
        "do6": "Verifique con su abogado que su línea esté registrada como llamada abogado-cliente antes de hablar de detalles del caso.",
        "dont1": "No diga nada sobre lo que ocurrió. Incluso «Yo no lo hice» puede usarse en su contra.",
        "dont2": "No mencione información sobre coartadas, coacusados ni ninguna otra persona involucrada. Comparta eso solo con su abogado.",
        "dont3": "No pida a nadie que destruya, mueva o guarde ningún objeto relacionado con el incidente.",
        "dont4": "No llame a la supuesta víctima, ni siquiera para disculparse o explicarse.",
        "dont5": "No hable en clave. Las fuerzas del orden están entrenadas para interpretar el lenguaje codificado, y un jurado puede extraer inferencias desfavorables de un discurso evasivo.",
        "c1Title": "Las Llamadas Son Grabadas",
        "c1": reviewedRightsCopy.callsDetail,
        "c2Title": "Qué Compartir",
        "c2": "Lo más importante que debe compartir: el nombre del centro, su número de fichaje, los cargos tal como están escritos y cualquier fecha de tribunal asignada. La persona a quien llame necesita esto para encontrar un abogado y dar seguimiento a su caso.",
        "c3Title": "Representación Legal",
        "c3": "Si no puede pagar un abogado, el tribunal designa uno en su primera comparecencia. Un familiar puede contactar la oficina del defensor público del condado donde fue arrestado para preguntar sobre el proceso de designación.",
        "c4Title": "Qué No Discutir",
        "c4": "Esta llamada no es el lugar para describir lo que ocurrió, discutir evidencia o coordinar con alguien relacionado con el caso. Esas conversaciones no están protegidas y pasan a formar parte del registro.",
        "dont6": "No asuma que las cartas, mensajes de texto o correos electrónicos desde la cárcel son más privados que las llamadas telefónicas. No lo son."
      },
      "step4": {
        "title": "Audiencia de Fianza",
        "timeframe": "Normalmente dentro de las 24–48 horas",
        "context": "Un juez establecerá las condiciones de su puesta en libertad o denegará la fianza. Esta suele ser una de las audiencias iniciales más importantes porque determina si regresa a casa o permanece detenido mientras avanza su caso.",
        "do1": "Si tiene abogado, pídale que argumente su puesta en libertad bajo su propia responsabilidad (OR) o una fianza más baja.",
        "do2": "Mantenga la calma, sea respetuoso y presente una imagen adecuada. Las primeras impresiones importan.",
        "do3": "Si habla, mencione sus vínculos con la comunidad: familia, trabajo, tiempo de residencia en la zona.",
        "dont1": "No diga nada sobre los hechos subyacentes del caso en la audiencia de fianza.",
        "dont2": "No renuncie a su derecho a una audiencia de fianza.",
        "dont3": "No asuma que la fianza será inaccesible. Hay opciones si no puede pagarla.",
        "bailHeader": "Si no puede costear la fianza, estas son sus opciones:",
        "bail1": "Solicitar la libertad bajo su propia responsabilidad (OR): pida a su abogado que argumente que usted no es un riesgo de fuga. No se requiere dinero. El juez considera los vínculos comunitarios, el empleo y la familia.",
        "bail2": "Solicitar la reducción de la fianza: su abogado puede argumentar que la fianza es excesiva en relación con sus ingresos. Los tribunales están obligados a considerar su capacidad de pago.",
        "bail3": "Fondo de fianza: organizaciones sin fines de lucro que pagan la fianza de personas que no pueden permitírsela. Busque «fondo de fianza [su ciudad]» o consulte a su abogado. El dinero se reutiliza normalmente al terminar su caso.",
        "bail4": "Agencia de fianzas: un fiador paga su fianza completa a cambio de una tarifa no reembolsable (generalmente del 10–15%). Advertencia: si no se presenta al tribunal, el fiador puede perseguirle y quedarse con cualquier garantía que haya ofrecido.",
        "bail5": "Fianza hipotecaria: use el valor acumulado de su vivienda como garantía en lugar de efectivo. Riesgo: el tribunal puede imponer un gravamen sobre la propiedad si falta a una audiencia.",
        "c1Title": "Cómo Se Fija la Fianza",
        "c1": "Si se fija fianza, y por qué monto, depende de los cargos, los antecedentes penales, los vínculos con la comunidad y el riesgo de fuga. Estos factores se presentan al tribunal en una audiencia de fianza.",
        "c2Title": "Condiciones de Fianza",
        "c2": "Si se le pone en libertad bajo fianza, cada condición de la fianza es un requisito legal. Cualquier infracción — incluso accidental — normalmente resulta en un arresto inmediato y la pérdida del dinero depositado.",
        "c3Title": "Tipos de Fianza",
        "c3": "Las opciones de fianza incluyen: pago total, fianza (un agente de fianzas cobra generalmente el 10-15%, no reembolsable), fianza con propiedad, o libertad bajo su propia palabra si el tribunal lo concede.",
        "c4Title": "Si Permanece Detenido",
        "c4": "Si permanece detenido, un abogado puede solicitar una audiencia de reducción de fianza. Este es un paso importante que su abogado debe conocer tan pronto sea contactado.",
        "bail6": "Permanecer detenido temporalmente. En ocasiones, el plazo hasta la lectura de cargos es suficientemente corto como para que luchar por la puesta en libertad sea menos crítico. Consúltelo con su abogado."
      },
      "step5": {
        "title": "Obtener Representación Legal",
        "timeframe": "Antes de su lectura de cargos",
        "context": "Tiene derecho a un abogado en cada etapa crítica de su caso. Si no puede costearlo, el tribunal le asignará un defensor público — solicítelo diciéndoselo al juez en su primera comparecencia. No hable sobre su caso sin tener abogado.",
        "do1": "Si no puede costear un abogado, solicite formalmente un defensor público en su primera comparecencia ante el tribunal.",
        "do2": "Si puede costear un abogado, pida a su familia que llame de inmediato a abogados penalistas privados. Muchos ofrecen consultas de urgencia.",
        "do3": "Cuando hable con su abogado, cuéntele todo. Esas conversaciones están protegidas por el privilegio abogado-cliente.",
        "dont1": "No renuncie a su derecho a un abogado. Representarse a sí mismo en un caso penal casi nunca es una buena idea.",
        "dont2": "No se demore. Cuanto antes participe un abogado, más puede hacer.",
        "dont3": "No haga ningún trato ni declaración a los fiscales sin un abogado presente.",
        "c1Title": "Derecho a Representación",
        "c1": "El derecho a un abogado se aplica en cada etapa crítica de su caso. Si no puede pagar uno, el tribunal designa un defensor público en su primera comparecencia — usted le dice al juez que necesita abogado designado.",
        "c2Title": "Participación Temprana",
        "c2": "Cuanto antes se involucre un abogado, más opciones quedan disponibles. Algunos pasos — como cartas de preservación de pruebas para filmaciones de vigilancia o cámaras corporales — tienen ventanas de tiempo que se cierran horas o días después de un arresto.",
        "c3Title": "Privilegio Abogado-Cliente",
        "c3": "Todo lo que le diga a su abogado está protegido por el privilegio abogado-cliente. Lo que le diga a cualquier otra persona — familiares, amigos o personal de la cárcel — no está protegido y puede usarse como prueba.",
        "c4Title": "Declaraciones a Fiscales",
        "c4": "Los acuerdos o declaraciones hechas a fiscales sin un abogado presente pueden tener consecuencias graves. El privilegio abogado-cliente comienza solo cuando existe una relación abogado-cliente.",
        "attorneyUrgencyTitle": "Por qué hoy — y no la próxima semana — importa",
        "attorneyUrgencyBody": "Un abogado involucrado en la comisaría, antes de que se presenten formalmente los cargos, a veces puede hablar con los investigadores e influir en qué se carga — o si se presentan cargos en absoluto. Un abogado que interviene en la lectura de cargos ya no tiene esa opción. Las pruebas se eliminan, las decisiones de acusación se consolidan y la ventana para una intervención temprana se cierra. Cuanto antes se contrate un abogado, más amplio es el rango de resultados posibles.",
        "c5Title": "Cómo Se Asigna un Defensor Público",
        "c5": "Un defensor público es asignado por un juez en su primera comparecencia ante el tribunal. No puede obtener uno asignado de antemano, y llamar a la oficina del defensor público no cambiará esto. Lo que un familiar puede obtener llamando a la oficina del defensor público: orientación general sobre qué tribunal probablemente verá el caso y qué esperar. Lo que no pueden obtener: un abogado asignado a su caso. Hasta que haya un abogado presente, su protección más efectiva es una invocación clara y consistente: «Quiero un abogado. No responderé ninguna pregunta.»"
      },
      "step6": {
        "title": "Lectura de Cargos: Su Primera Comparecencia ante el Tribunal",
        "timeframe": "A menudo entre 24 y 72 horas; depende del estado y de si está bajo custodia",
        "context": "En la lectura de cargos, se le leen formalmente los cargos y se le pide que introduzca una declaración. Esta es una decisión crítica que su abogado debe guiarle. El juez también abordará la fianza en esta audiencia.",
        "do1": reviewedRightsCopy.pleaShort,
        "do2": "Si aún no tiene abogado, informe al juez. Puede pedir más tiempo para conseguir uno, o solicitar un abogado de oficio si no puede permitírselo.",
        "do3": "Vista ropa limpia y apropiada si ha sido puesto en libertad bajo fianza.",
        "dont1": "Introducir cualquier declaración sin haber hablado primero con un abogado significa tomar una decisión con efectos legales permanentes, sin conocer todas sus opciones.",
        "dont2": "No hable con el juez sobre los hechos de su caso.",
        "dont3": "Si falta a una comparecencia obligatoria, el tribunal normalmente emitirá una orden de arresto. También puede haber otras consecuencias. Si no puede asistir o faltó a una fecha, contacte cuanto antes a su abogado o al tribunal.",
        "c1Title": "Introducir una Declaración",
        "c1": reviewedRightsCopy.pleaDetail,
        "c2Title": "Sin Representación",
        "c2": "Si comparece sin abogado, informe al juez. Puede pedir más tiempo para conseguir uno, o solicitar abogado de oficio en esta audiencia.",
        "c3Title": "Qué Es la Lectura de Cargos",
        "c3": "La lectura de cargos es un paso procesal — no el punto donde se decide el caso. Intentar explicar su situación o abordar los méritos del caso en la lectura de cargos generalmente no ayuda y puede crear problemas.",
        "c4Title": "Fianza en la Lectura de Cargos",
        "c4": "La fianza puede abordarse en la lectura de cargos. Si está detenido, se pueden presentar argumentos de fianza aquí. Si ya fue puesto en libertad, las condiciones pueden ajustarse.",
        "whoCharges": {
          "heading": "¿Quién lo está acusando realmente?",
          "intro": "La policía arresta, pero una oficina separada decide qué cargos presentar y lleva el caso ante el tribunal. Esta oficina se llama el fiscal. No es el departamento de policía, y saber qué oficina es afecta su defensa desde el primer día.",
          "howToFindHeading": "Cómo averiguar qué oficina lo acusó",
          "howToFind": "Todo documento de acusación lleva el nombre de la oficina fiscal en el encabezado, generalmente en la esquina superior izquierda. Busque un nombre como 'Fiscalía del Distrito,' 'Procurador de la Ciudad' o 'Fiscal de los Estados Unidos.' Los números de caso federal tienen un formato distinto (por ejemplo, 2:24-CR-00123). Su abogado lo reconocerá de inmediato.",
          "layersHeading": "La oficina fiscal depende del delito y del lugar donde ocurrió",
          "layerFederal": "Delitos federales: Procesados por la Fiscalía Federal en el tribunal federal. Si agentes federales (FBI, DEA, ATF o ICE en casos penales) lo arrestaron, su caso probablemente es federal. Las reglas, plazos y sentencias son muy diferentes a los tribunales estatales.",
          "layerCounty": "Delitos graves (estatales): Procesados por el Fiscal del Distrito del condado donde ocurrió el delito. En algunos estados se llama Fiscal Estatal o Fiscal del Condado.",
          "layerCity": "Delitos menores: A menudo procesados por un procurador municipal, no por el Fiscal del Distrito del condado. En grandes metrópolis como Los Ángeles, cada ciudad incorporada tiene su propio procurador que opera de forma independiente. La ciudad donde ocurrió el delito determina qué oficina tiene el caso.",
          "layerContracted": "Algunas ciudades pequeñas contratan firmas de abogados privadas para procesar ciertos casos. Su abogado puede identificarlo con el número del caso y los documentos judiciales.",
          "whyMatters": "Cada oficina tiene diferentes políticas de negociación, programas de derivación y personal. Su abogado necesita saber qué oficina tiene su caso antes de poder evaluar sus opciones.",
          "action": "Dígale a su abogado el nombre exacto de la oficina fiscal que aparece en sus documentos. Si aún no tiene documentos, pueden buscarlo una vez que tengan su número de caso."
        }
      },
      "step7": {
        "title": "Entre Ahora y Su Próxima Fecha Judicial",
        "timeframe": "En curso",
        "context": "Tras la lectura de cargos, su caso entra en la fase previa al juicio. Lo que haga y no haga durante este período importa.",
        "do1": "Asista a todas las fechas judiciales sin excepción. Faltar a una audiencia resulta en una orden de arresto y la pérdida de cualquier fianza.",
        "do2": "Cumpla exactamente todas las condiciones de su fianza o libertad. Las infracciones resultan en un arresto inmediato.",
        "do3": "Escriba todo lo que recuerde sobre el incidente lo antes posible, mientras está fresco.",
        "do4": "Comuníquese con su abogado de forma puntual y honesta.",
        "c1Title": "Fechas Judiciales",
        "c1": "Las fechas judiciales son obligatorias. Faltar a una audiencia resulta en una orden de arresto y la pérdida de cualquier fianza. Establezca múltiples recordatorios para cada fecha programada.",
        "c2Title": "Condiciones de Fianza",
        "c2": "Las condiciones de la fianza deben seguirse exactamente. Cualquier infracción — incluso accidental — resulta en arresto inmediato.",
        "c3Title": "Conversaciones",
        "c3": "Las conversaciones sobre su caso fuera del privilegio abogado-cliente no están protegidas. Las llamadas desde la cárcel, mensajes de texto, conversaciones con familiares y amigos, y publicaciones en redes sociales pueden ser obtenidas y usadas como prueba.",
        "c4Title": "Contacto con Testigos",
        "c4": "El contacto con supuestas víctimas o testigos durante un caso activo puede plantear preocupaciones legales incluida la obstrucción a la justicia. Un abogado debe asesorar antes de cualquier contacto de ese tipo.",
        "c5Title": "Su Recuerdo",
        "c5": "Su recuerdo de lo sucedido es potencialmente importante para su defensa. Registrar sus memorias mientras están frescas puede ser útil para compartir con su abogado.",
        "dont1": "El contacto con supuestas víctimas o testigos durante un caso activo puede plantear serias preocupaciones legales, incluyendo obstrucción a la justicia. Su abogado debe aconsejarle antes de que contacte a cualquier persona relacionada con el caso.",
        "dont2": "Lo que publique sobre su caso en redes sociales puede ser obtenido por los fiscales y utilizado en el tribunal. Muchos abogados aconsejan no hablar públicamente del caso por esta razón.",
        "dont3": "Las conversaciones sobre su caso fuera del privilegio abogado-cliente no están protegidas. Familiares y amigos pueden ser requeridos por ley a testificar sobre lo que usted les dijo. Su abogado puede orientarle sobre qué, si acaso, es apropiado compartir.",
        "dont4": "Nuevos incidentes criminales mientras un caso está pendiente pueden afectar las condiciones de la fianza, aumentar la exposición legal y complicar la defensa.",
        "supportBridge": "Ser arrestado afecta más que solo el caso legal. La vivienda, los beneficios, el empleo y la estabilidad familiar a menudo se ven afectados al mismo tiempo, y las órdenes judiciales pueden requerirle completar clases específicas o servicio comunitario. La sección de Apoyo para la Vida de este sitio lo cubre todo.",
        "supportBridgeLink": "Ir a Apoyo para la Vida",
        "twoOneBridge": "Para servicios locales cerca de usted, llame o envíe un mensaje al 211 — gratuito y disponible las 24 horas."
      }
    }
  },
  "collateralConsequences": {
    "drivingDeadlines": {
      "GA": "Georgia: el DDS-1205 da 30 días calendario desde su entrega para elegir una opción disponible, incluida una audiencia.",
      "AZ": "Arizona: conforme al § 28-1385, el departamento debe recibir la solicitud dentro de los 30 días posteriores a la fecha del aviso.",
      "CO": "Colorado: si un agente entrega el aviso de consentimiento expreso, solicite audiencia en siete días. Si llega por correo, consulte la fecha de respuesta en la carta.",
      "CA": "California: solicite la audiencia administrativa dentro de los 10 días de recibir la orden de suspensión.",
      "TX": "Texas: solicite la audiencia ALR dentro de los 15 días de recibir el aviso DIC-25.",
      "FL": "Florida: solicite revisión formal o informal dentro de los 10 días posteriores a la emisión del aviso de suspensión.",
      "NC": "Carolina del Norte: puede impugnar la revocación civil en la primera comparecencia o dentro de los 10 días desde que surta efecto.",
      "OH": "Ohio: apele una suspensión por consentimiento implícito en la primera comparecencia o dentro de los 30 días posteriores a esa comparecencia."
    },
    "checkSnap": "Consulte las reglas vigentes de SNAP estatal sobre delitos graves de drogas",
    "scSnap": "Delito grave de drogas cometido después del 22 de agosto de 1996; consulte a DSS sobre indulto o cancelación",
    "unsure": "No estoy seguro/a",
    "unresolved": "Temas sobre los que tenía dudas",
    "skippedCharge": "Omitió el tipo de cargo, por lo que este resumen no cubre las consecuencias específicas de su cargo.",
    "badge": "Etapa de arresto",
    "pageTitle": "Verificador de Riesgos al Momento del Arresto",
    "pageDesc": "Responda siete preguntas sobre su situación para ver qué temas podrían requerir atención. Puede elegir «No estoy seguro/a» en cualquier pregunta.",
    "qOf": "Pregunta {{n}} de {{total}}",
    "yes": "Sí",
    "no": "No",
    "back": "Volver",
    "resultsTitle": "Su Resumen de Riesgos",
    "resultsDesc": "Estos sistemas pueden estar en riesgo inmediato según sus respuestas. Los elementos más urgentes aparecen primero.",
    "noRiskTitle": "Sus respuestas no señalaron ningún tema",
    "noRiskDesc": "Podría haber otras consecuencias. Este cuestionario solo cubre algunos temas.",
    "whatLabel": "Qué está en riesgo",
    "timelineLabel": "Plazo",
    "actionLabel": "Mejores prácticas",
    "disclaimer": "Estos resultados son señales de riesgo preliminares únicamente, no determinaciones legales. Si una consecuencia aplica realmente depende de los cargos específicos, la jurisdicción y el resultado del caso.",
    "generalInfo": "Solo información general. No es asesoramiento legal. Consulte a un abogado calificado para asesoramiento específico a su situación.",
    "copyBtn": "Copiar resumen",
    "copiedBtn": "Copiado",
    "printBtn": "Imprimir",
    "restart": "Comenzar de nuevo",
    "backToHub": "Volver al Centro de Defensores",
    "privacyStrip": "Esta herramienta no almacena ninguna de sus respuestas. Todo el procesamiento ocurre localmente en su dispositivo.",
    "printHeading": "RESUMEN DE RIESGOS AL MOMENTO DEL ARRESTO",
    "printDate": "Generado: {{date}}",
    "printNoRisk": "Sus respuestas no señalaron ningún tema",
    "printTimeline": "Plazo:",
    "printAction": "Mejores prácticas:",
    "printDisclaimer": "Estos resultados son señales de riesgo preliminares únicamente, no determinaciones legales. Si una consecuencia aplica realmente depende de los cargos específicos, la jurisdicción y el resultado del caso. Solo información general. No es asesoramiento legal. Consulte a un abogado calificado para asesoramiento específico a su situación.",
    "questions": {
      "housing": {
        "question": "¿Alquila vivienda o vive en una vivienda subsidiada o con Sección 8?",
        "sub": "Incluye vivienda pública, vales de la Sección 8 o cualquier alquiler con asistencia gubernamental."
      },
      "employment": {
        "question": "¿Está trabajando actualmente?",
        "sub": "Incluye trabajo a tiempo completo, parcial, por cuenta propia o cualquier trabajo remunerado."
      },
      "immigration": {
        "question": "¿La persona que enfrenta los cargos carece de ciudadanía estadounidense?",
        "sub": "Elija Sí si esa persona tiene residencia permanente legal (tarjeta verde) o si por otra razón no es ciudadana estadounidense. Si responde por otra persona, conteste sobre ella.",
        "privacyNote": "Esta respuesta nunca se almacena ni se transmite. Solo se procesa en su navegador."
      },
      "benefits": {
        "question": "¿Recibe beneficios federales?",
        "sub": "Incluye SNAP, SSI, SSDI, Medicaid, Sección 8, TANF u otros programas de asistencia federal."
      },
      "children": {
        "question": "¿Tiene hijos menores de edad bajo su cuidado?",
        "sub": "Incluye hijos bajo su custodia o de los que usted es el cuidador principal."
      },
      "supervision": {
        "question": "¿Está actualmente en libertad condicional o supervisada?",
        "sub": "Incluye cualquier supervisión activa, liberación condicional u orden de supervisión comunitaria."
      },
      "license": {
        "question": "¿Tiene una licencia profesional u ocupacional?",
        "sub": "Incluye enfermería, docencia, contratista, guardia de seguridad, bienes raíces y otras profesiones con licencia."
      }
    },
    "chargeType": {
      "heading": "¿Qué tipo de cargo involucra este caso?",
      "sub": "Esto nos ayuda a identificar las consecuencias más relevantes para su situación. Su respuesta nunca se almacena.",
      "skip": "Omitir — aún no estoy seguro/a",
      "options": {
        "dui": "DUI / Conducción bajo los efectos del alcohol o drogas",
        "drug_possession": "Posesión o consumo de drogas",
        "drug_trafficking": "Venta, distribución o tráfico de drogas",
        "theft_property": "Robo, allanamiento u otro delito contra la propiedad",
        "domestic_violence": "Violencia doméstica o agresión",
        "sex_offense": "Delito sexual",
        "other": "Otro / No está en la lista"
      }
    },
    "risks": {
      "supervision": {
        "title": "Riesgo de Violación de Supervisión",
        "what": "Si está en libertad vigilada o en libertad condicional y le arrestan de nuevo, se puede presentar un informe que alegue un incumplimiento de las condiciones de supervisión. El arresto por sí solo no demuestra un incumplimiento.",
        "clock": "Es posible que permanezca bajo custodia hasta una audiencia de revocación separada. La audiencia puede celebrarse mientras la nueva causa penal sigue pendiente.",
        "action": "Su abogado puede explicarle las condiciones de notificación, la audiencia y los posibles resultados.",
        "linkLabel": "Obtener orientación del caso"
      },
      "immigration": {
        "title": "Riesgo de Detención de ICE e Inmigración",
        "what": "ICE puede presentar una orden de detención contra cualquier persona no ciudadana registrada en una cárcel local, solicitando que la cárcel retenga a la persona hasta 48 horas después de su fecha de liberación para que ICE pueda tomar custodia. Los cargos penales o una condena también pueden afectar el estatus de visa, la elegibilidad para la tarjeta verde y crear motivos de expulsión.",
        "clock": "Una orden de detención de ICE puede emitirse en cuestión de horas después del registro. Esta es una de las consecuencias más rápidas de un arresto.",
        "action": "Contacte a un abogado de inmigración lo antes posible, antes de cualquier discusión sobre declaraciones. Los cargos penales y las consecuencias migratorias deben evaluarse juntos.",
        "linkLabel": "Orientación de inmigración"
      },
      "children": {
        "title": "Riesgo de Bienestar Infantil y Custodia",
        "what": "Las fuerzas del orden pueden notificar a los Servicios de Protección de Menores en el momento del arresto, especialmente si los niños estaban presentes o usted es el único cuidador. Una investigación abierta de CPS puede afectar los acuerdos de custodia y los derechos parentales antes de cualquier condena.",
        "clock": "CPS puede ser notificado en el momento del arresto. Si los niños se quedan sin cuidado, la colocación de emergencia puede ocurrir el mismo día.",
        "action": "Tener el cuidado de los niños organizado con un adulto de confianza es importante si existe posibilidad de detención. Documentar los acuerdos de custodia existentes y comunicarse con un abogado si CPS hace contacto son pasos generalmente recomendados.",
        "linkLabel": "Apoyo para cuidado infantil"
      },
      "housing": {
        "title": "Riesgo de Vivienda y Desalojo",
        "what": "En la vivienda con asistencia federal, un arresto por sí solo no demuestra actividad delictiva. Las pruebas de la conducta pueden dar lugar a medidas incluso sin condena. Los alquileres privados tienen otras reglas.",
        "clock": "El aviso de terminación y el plazo para solicitar una audiencia son distintos. Revise el motivo, la fecha de recepción y las instrucciones del aviso.",
        "action": "Revise su contrato para ver las cláusulas de arresto o actividad criminal. Si vive en vivienda pública o usa un vale de la Sección 8, contacte a un abogado de vivienda antes de que la autoridad de vivienda se comunique con usted.",
        "linkLabel": "Apoyo de vivienda"
      },
      "employment": {
        "title": "Riesgo de Empleo",
        "what": "Los empleadores a voluntad pueden despedir después de un arresto incluso sin condena. Algunos empleos requieren que los empleados reporten los arrestos a recursos humanos dentro de un número determinado de días. Los puestos que requieren autorización de seguridad o trabajo con poblaciones vulnerables enfrentan el mayor riesgo de suspensión.",
        "clock": "No hay un plazo establecido. Un empleador a voluntad puede actuar de inmediato. Revise su contrato de trabajo para conocer los requisitos de notificación.",
        "action": "Revisar su contrato de trabajo y el manual del empleado para conocer las obligaciones de notificación de arrestos es un buen primer paso. La mayoría de los abogados aconsejan no proporcionar información voluntariamente a su empleador antes de consultar con un abogado.",
        "linkLabel": "Apoyo de empleo"
      },
      "benefits": {
        "title": "Riesgo de Beneficios Federales",
        "what": "Una condena por ciertos delitos graves de drogas puede afectar SNAP o TANF según el estado. Otros miembros del hogar pueden seguir siendo elegibles. Se eliminó la antigua restricción de ayuda federal estudiantil por condenas de drogas.",
        "clock": "Los pagos de SSI cesan por cada mes calendario completo en reclusión. Los de SSDI pueden cesar tras una condena y más de 30 días consecutivos de reclusión. Medicaid puede limitar servicios en custodia. Consulte a SNAP sobre los plazos para informar cambios del hogar.",
        "action": "Contacte a su trabajador social de beneficios para comprender sus obligaciones de notificación. Pregúntele a su abogado si los cargos que enfrenta conllevan consecuencias automáticas en los beneficios.",
        "linkLabel": "Apoyo financiero"
      },
      "license": {
        "title": "Riesgo de Licencia Profesional",
        "what": "Consulte las reglas de su profesión y licencia. Según la junta, un arresto, una acusación formal por delito grave, una condena o una sanción pueden requerir notificación.",
        "clock": "El plazo comienza con el hecho que indique su junta. Revise el formulario antes de suponer que comienza con el arresto.",
        "action": "Consulte las reglas de su junta de licencias sobre la notificación de arrestos. Contacte a un abogado que maneje asuntos de licencias profesionales antes de reportar a su junta.",
        "linkLabel": "Encontrar ayuda legal"
      },
      "driverLicense": {
        "title": "Riesgo de Suspensión de Licencia de Conducir",
        "what": "Tras un arresto por DUI, un resultado de prueba que supere el límite aplicable o negarse a la prueba puede iniciar una suspensión administrativa. Una condena puede causar otra suspensión. Los resultados pueden ser distintos.",
        "clock": "Revise el aviso de inmediato. La fecha de inicio de la suspensión y el plazo para pedir audiencia son distintos. Ambos dependen de la ley estatal y del aviso.",
        "action": "Pida a su abogado que presente una solicitud de audiencia ante el DMV de inmediato — no espere la fecha de su tribunal. También pregunte sobre opciones de licencia restringida o de emergencia y si un dispositivo de bloqueo de encendido puede permitirle conducir durante el período de suspensión.",
        "linkLabel": "Ayuda con transporte y licencia"
      },
      "driverLicenseCheck": {
        "title": "Licencia de Conducir — Verifique Su Estado",
        "what": "En algunos estados, una condena por ciertos delitos de drogas puede afectar la licencia aunque no haya intervenido un vehículo. Un cargo pendiente por sí solo no activa una suspensión basada en una condena.",
        "clock": "En Florida, § 322.055 cubre ciertas condenas por drogas de adultos, con excepciones. En Texas, § 521.372 distingue las condenas aplicables y ciertas suspensiones ordenadas por el tribunal. Importan el estado y la resolución.",
        "action": "Pregúntele específicamente a su abogado si su estado suspende las licencias de conducir por este tipo de condena por drogas y si hay disponible una licencia restringida o de emergencia. No asuma que su licencia está segura — ni que está en riesgo — sin confirmar la ley de su estado.",
        "linkLabel": "Ayuda con transporte y licencia"
      },
      "sexOffender": {
        "title": "Riesgo de Registro como Delincuente Sexual",
        "what": "Algunas condenas pueden exigir el registro de delincuentes sexuales. La obligación, su duración, la divulgación pública y las restricciones de residencia dependen del delito exacto, la jurisdicción y las circunstancias personales. Una acusación por sí sola no establece estas consecuencias.",
        "clock": "Los plazos de registro y actualización varían. Confirme pronto las obligaciones aplicables con su abogado y la agencia de registro. El incumplimiento puede ser un delito separado; su clasificación y cualquier responsabilidad federal dependen de la ley y los hechos.",
        "action": "Antes de aceptar un acuerdo de culpabilidad, pregunte si debe registrarse, cómo se asigna el nivel, el período mínimo, las obligaciones de informar y si puede solicitar la terminación del registro. Cumplir un período mínimo no siempre termina el registro automáticamente.",
        "linkLabel": "Encontrar ayuda legal"
      }
    },
    "stateDeadlines": {
      "selectorLabel": "Ver plazos según el estado",
      "selectorPlaceholder": "Seleccione un estado para ver los plazos locales",
      "calloutHeading": "{{stateName}} — Regla local",
      "calloutSource": "Fuente: {{source}}",
      "calloutNote": "Solo orientación general. Verifique con un abogado autorizado antes de depender de esta información.",
      "entries": {
        "federal": {
          "stateName": "Federal (reglas del HUD / reglas federales)",
          "housing": {
            "headline": "Revise el aviso de terminación y el plazo separado de audiencia",
            "detail": "Por falta de pago en vivienda pública federal, el aviso escrito de terminación debe dar al menos 30 días. Para ciertas amenazas, actividades delictivas o condenas por delito grave, el plazo debe ser razonable y no superar 30 días. La solicitud de audiencia tiene su propio plazo según la autoridad. La admisión tiene otras reglas.",
            "source": "24 C.F.R. § 966.4(l)(3); 42 U.S.C. § 1437d"
          },
          "license": {
            "headline": "No existe un plazo federal único de notificación — consulte los términos específicos de su licencia o autorización de seguridad",
            "detail": "Cada agencia federal y organismo de licencias tiene sus propias reglas de notificación. Las autorizaciones de seguridad y muchas licencias federales generalmente exigen autoinformar un arresto dentro de 5 a 30 días. No presentar un informe requerido puede tratarse como una infracción separada. Revise de inmediato su documentación específica."
          }
        },
        "AL": {
          "stateName": "Alabama",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Alabama siguen los requisitos mínimos federales del HUD — aviso por escrito de terminación del contrato con razones específicas y derecho a solicitar una audiencia de queja. Alabama no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto para conocer el plan administrativo específico de su PHA antes de que se emita un aviso formal.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de una condena; rige la reforma de nexo de 2019",
            "detail": "La HB 244 de Alabama (2019) exige que las juntas de licencias realicen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Alabama exigen autoinformar una condena o declaración de culpabilidad dentro de 30 días. Un arresto por sí solo generalmente no es un evento informable, salvo que las reglas de la junta indiquen lo contrario.",
            "source": "Ala. Code § 41-22-1 et seq.; HB 244 (2019)"
          }
        },
        "AK": {
          "stateName": "Alaska",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Alaska siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Alaska no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Si recibe un aviso de vivienda relacionado con actividad delictiva, solicite una audiencia de queja de inmediato — el plazo suele ser de 10 a 14 días desde la recepción del aviso.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de una condena; se requiere nexo para la denegación",
            "detail": "La Alaska Stat. § 08.01.075 prohíbe que las juntas de licencias denieguen una licencia únicamente por una condena previa sin una determinación de nexo. La mayoría de las juntas de Alaska exigen autoinformar una condena final dentro de 30 días. Un arresto sin condena generalmente no es informable, salvo que las regulaciones específicas de la junta lo requieran.",
            "source": "Alaska Stat. § 08.01.075"
          }
        },
        "AZ": {
          "stateName": "Arizona",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Arizona siguen los requisitos mínimos federales del HUD — aviso por escrito de terminación del contrato con razones específicas y derecho a solicitar una audiencia de queja. Arizona no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda lo antes posible tras un arresto, antes de que se emita un aviso formal.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "La Ariz. Rev. Stat. § 41-1093 et seq. (2019) exige que las juntas de licencias realicen una evaluación individualizada y apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Arizona exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Ariz. Rev. Stat. § 41-1093 et seq. (2019)"
          }
        },
        "AR": {
          "stateName": "Arkansas",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Arkansas siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Arkansas no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se requiere nexo desde 2019",
            "detail": "La Ark. Code Ann. § 17-1-103 (2019) exige que las juntas de licencias consideren si una condena está directamente relacionada con la ocupación antes de denegar una licencia. La mayoría de las juntas de Arkansas exigen autoinformar una condena final dentro de 30 días. Un arresto por sí solo generalmente no es un evento informable.",
            "source": "Ark. Code Ann. § 17-1-103 (2019)"
          }
        },
        "CA": {
          "stateName": "California",
          "housing": {
            "headline": "Revise el aviso de terminación y el plazo separado de audiencia",
            "detail": "Por falta de pago en vivienda pública federal, el aviso escrito de terminación debe dar al menos 30 días. Para ciertas amenazas, actividades delictivas o condenas por delito grave, el plazo debe ser razonable y no superar 30 días. La solicitud de audiencia tiene su propio plazo según la autoridad. La admisión tiene otras reglas.",
            "source": "HUD 24 C.F.R. § 966.4; Cal. Gov. Code § 12955"
          },
          "license": {
            "headline": "El hecho que debe notificarse depende de la junta",
            "detail": "En California, los médicos deben comunicar una acusación formal por delito grave o una condena por delito menor o grave en 30 días. Los profesionales de Ciencias del Comportamiento informan las condenas por delitos menores y graves en 30 días. El personal de enfermería registrado informa condenas y sanciones a la licencia en 30 días, con excepciones para ciertas infracciones. Consulte el formulario de su junta.",
            "source": "Cal. Bus. & Prof. Code § 802.1"
          }
        },
        "CO": {
          "stateName": "Colorado",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; Denver tiene una ordenanza de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Colorado siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja. La Ordenanza de Vivienda de Oportunidad Justa de Denver (vigente desde enero de 2022) prohíbe a los propietarios preguntar sobre antecedentes penales antes de una oferta de arrendamiento condicional. Fuera de Denver, Colorado no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4; Denver Ord. 21-1370"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "La Colo. Rev. Stat. § 24-34-101 et seq. (HB 19-1275, 2019) exige que las juntas de licencias realicen una evaluación individualizada y apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Colorado exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Colo. Rev. Stat. § 24-34-101 et seq. (HB 19-1275, 2019)"
          }
        },
        "CT": {
          "stateName": "Connecticut",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Connecticut siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Connecticut no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados, aunque algunos municipios pueden tener protecciones locales. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4; Conn. Gen. Stat. § 46a-80"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se aplica el estándar de 'relación razonable'",
            "detail": "La Conn. Gen. Stat. § 46a-80 exige que las juntas de licencias apliquen un estándar de 'relación razonable' antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Connecticut exigen autoinformar una condena final dentro de 30 días. Un arresto sin condena generalmente no es informable, salvo que las reglas específicas de la junta indiquen lo contrario.",
            "source": "Conn. Gen. Stat. § 46a-80"
          }
        },
        "DE": {
          "stateName": "Delaware",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Delaware siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Delaware no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "La Del. Code Ann. tit. 29 § 8735(y) (2019) exige que las juntas de licencias realicen una evaluación individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Delaware exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Del. Code Ann. tit. 29 § 8735(y) (2019)"
          }
        },
        "DC": {
          "stateName": "Distrito de Columbia",
          "housing": {
            "headline": "La Ley de Detección de Antecedentes Penales Justos de DC prohíbe consultar antes de una oferta condicional",
            "detail": "La Ley de Detección de Antecedentes Penales Justos para Vivienda de DC (D.C. Code § 42-3505.08, 2016) prohíbe a los propietarios preguntar sobre antecedentes penales hasta después de hacer una oferta condicional de arrendamiento. Tras la oferta condicional, los propietarios solo pueden considerar ciertos delitos con evaluación individualizada. El DC también sigue las reglas federales del HUD para vivienda pública — aviso por escrito y oportunidad de audiencia de queja antes de cualquier desalojo.",
            "source": "D.C. Code § 42-3505.08; HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo",
            "detail": "El D.C. Code § 47-2853.17 (2019) exige que las juntas de licencias del DC apliquen una evaluación individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas del DC exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables, salvo que las reglas específicas de la junta lo requieran.",
            "source": "D.C. Code § 47-2853.17 (2019)"
          }
        },
        "FL": {
          "stateName": "Florida",
          "housing": {
            "headline": "Las PHA siguen las reglas de aviso del HUD; algunos condados tienen protecciones locales adicionales",
            "detail": "Las autoridades de vivienda de Florida siguen los requisitos mínimos federales del HUD (aviso por escrito y oportunidad de audiencia de queja). Florida no tiene una ley estatal de vivienda de oportunidad justa. Las ordenanzas locales en Miami-Dade y otros condados pueden ofrecer derechos procesales adicionales. Comuníquese con su autoridad de vivienda tan pronto como tenga conocimiento de cualquier acción — las demoras dificultan las apelaciones.",
            "source": "HUD 24 C.F.R. § 966.4; Fla. Stat. § 760.23"
          },
          "license": {
            "headline": "La mayoría de las juntas de FL exigen informar dentro de 30 días de la condena o declaración",
            "detail": "El Estatuto de Florida § 456.0635 rige a los profesionales de la salud con licencia y exige informar ciertas acciones penales. La mayoría de las juntas de licencias de Florida exigen autoinformar una condena, declaración de culpabilidad o de no impugnación (no contest) dentro de 30 días. Los arrestos sin condena generalmente no son informables, salvo que el estatuto específico de la junta lo exija. No informar es en sí mismo un motivo separado de sanción disciplinaria.",
            "source": "Fla. Stat. §§ 456.0635, 456.072(1)(c)"
          }
        },
        "GA": {
          "stateName": "Georgia",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; solicite la audiencia administrativa generalmente dentro de 10 a 14 días del aviso",
            "detail": "Las autoridades de vivienda de Georgia siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Georgia no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Si fue arrestado y enfrenta una terminación de contrato por actividad delictiva, el plazo para solicitar la audiencia administrativa es generalmente de 10 a 14 días. Comuníquese con su autoridad de vivienda de inmediato.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; estándar de relación directa (2021)",
            "detail": "La O.C.G.A. § 43-1-19 (modificada en 2021) exige que las juntas de licencias apliquen un estándar de 'relación directa' antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Georgia exigen autoinformar una condena final dentro de 30 días. Un arresto sin condena generalmente no es informable, salvo que las reglas específicas de la junta indiquen lo contrario.",
            "source": "O.C.G.A. § 43-1-19 (modificada en 2021)"
          }
        },
        "HI": {
          "stateName": "Hawái",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Hawái siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Hawái no tiene una ley estatal de vivienda de oportunidad justa específicamente para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se requiere nexo para la denegación",
            "detail": "La Haw. Rev. Stat. § 831-3.1 exige que las juntas de licencias apliquen una evaluación individualizada antes de denegar una licencia por antecedentes penales. Hawái es uno de los estados pioneros en requerir una determinación de nexo. La mayoría de las juntas de Hawái exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Haw. Rev. Stat. § 831-3.1"
          }
        },
        "ID": {
          "stateName": "Idaho",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Idaho siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Idaho no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2020)",
            "detail": "El Idaho Code § 67-9406 (HB 357, 2020) exige que las juntas de licencias realicen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Idaho exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Idaho Code § 67-9406 (HB 357, 2020)"
          }
        },
        "IL": {
          "stateName": "Illinois",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; Chicago y el Condado de Cook tienen protecciones de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Illinois siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Chicago (RLTO § 5-12-170) y el Condado de Cook (Enmienda de Vivienda Justa, 2020) restringen el uso de antecedentes penales en decisiones de arrendamiento sin evaluación individualizada. No existe ley estatal para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato.",
            "source": "HUD 24 C.F.R. § 966.4; Chicago RLTO § 5-12-170; Cook County Just Housing Amendment (2020)"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la Ley de Licencias Justas (2021)",
            "detail": "La Ley de Licencias Justas para Ciudadanos que Regresan de Illinois (SB 1814, 2021) exige que las juntas de licencias apliquen una evaluación individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Illinois exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "IL Fair Licensure for Returned Citizens Act (SB 1814, 2021); 225 ILCS 450/2"
          }
        },
        "IN": {
          "stateName": "Indiana",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Indiana siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Indiana no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se requiere evaluación individualizada (2020)",
            "detail": "El Ind. Code § 25-1-1.2-5 (HEA 1059, 2020) exige que las juntas de licencias realicen una evaluación individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Indiana exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Ind. Code § 25-1-1.2-5 (HEA 1059, 2020)"
          }
        },
        "IA": {
          "stateName": "Iowa",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Iowa siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Iowa no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se requiere nexo (2020)",
            "detail": "El Iowa Code § 272C.2(2) (2020) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Iowa exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Iowa Code § 272C.2(2) (2020)"
          }
        },
        "KS": {
          "stateName": "Kansas",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Kansas siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Kansas no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2020)",
            "detail": "El Kan. Stat. Ann. § 74-120 (SB 367, 2020) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Kansas exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Kan. Stat. Ann. § 74-120 (SB 367, 2020)"
          }
        },
        "KY": {
          "stateName": "Kentucky",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Kentucky siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Kentucky no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2020)",
            "detail": "El Ky. Rev. Stat. Ann. § 335B.010 et seq. (SB 165, 2020) exige que las juntas de licencias realicen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Kentucky exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Ky. Rev. Stat. Ann. § 335B.010 et seq. (SB 165, 2020)"
          }
        },
        "LA": {
          "stateName": "Luisiana",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Luisiana siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Luisiana no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "La La. Rev. Stat. § 37:2950 (HB 707, 2021) exige que las juntas de licencias apliquen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Luisiana exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "La. Rev. Stat. § 37:2950 (HB 707, 2021)"
          }
        },
        "ME": {
          "stateName": "Maine",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Maine siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Maine no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "La Me. Rev. Stat. tit. 32 § 13862-A (2019) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Maine exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Me. Rev. Stat. tit. 32 § 13862-A (2019)"
          }
        },
        "MD": {
          "stateName": "Maryland",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; la ciudad de Baltimore tiene una ordenanza de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Maryland siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. La ciudad de Baltimore tiene una ordenanza de vivienda de oportunidad justa que restringe cómo los propietarios pueden usar los antecedentes penales. No existe ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "El Md. Code Ann., Bus. Occ. & Prof. § 1-304 (SB 782, 2019) exige que las juntas de licencias apliquen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Maryland exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Md. Code Ann., Bus. Occ. & Prof. § 1-304 (SB 782, 2019)"
          }
        },
        "MA": {
          "stateName": "Massachusetts",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; la reforma CORI limita cuándo los propietarios pueden preguntar sobre antecedentes penales",
            "detail": "Las autoridades de vivienda de Massachusetts siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. La reforma CORI estatal (M.G.L. c. 151B) restringe cuándo los propietarios con 6 o más unidades pueden preguntar sobre antecedentes penales. Boston tiene una ordenanza de vivienda de oportunidad justa. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4; M.G.L. c. 151B § 4(9)"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la Ley de Reforma de Justicia Penal (2018)",
            "detail": "La M.G.L. c. 6A § 18M (Ley de Reforma de Justicia Penal, 2018) exige que las juntas de licencias apliquen una evaluación individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Massachusetts exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables bajo la reforma CORI.",
            "source": "M.G.L. c. 6A § 18M; M.G.L. c. 151B § 4(9½) (CORI Reform Act)"
          }
        },
        "MI": {
          "stateName": "Michigan",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Michigan siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Michigan no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2018)",
            "detail": "El MCL § 338.41 et seq. (enmiendas al Código Ocupacional, 2018) exige que las juntas de licencias apliquen una evaluación individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Michigan exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "MCL § 338.41 et seq. (Occupational Code amendments, 2018)"
          }
        },
        "MN": {
          "stateName": "Minnesota",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; Minneapolis y St. Paul restringen consultas sobre antecedentes penales en solicitudes",
            "detail": "Las autoridades de vivienda de Minnesota siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Minneapolis y St. Paul tienen ordenanzas de vivienda de oportunidad justa que prohíben consultar antecedentes penales en solicitudes de arrendamiento antes de una oferta condicional. No existe ley estatal para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4; Minneapolis Fair Chance in Housing Ordinance (2020)"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se aplica el estándar de relación directa",
            "detail": "La Minn. Stat. § 364.03 exige que las juntas de licencias apliquen un estándar de 'relación directa' antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Minnesota exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Minn. Stat. § 364.03"
          }
        },
        "MS": {
          "stateName": "Misisipi",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Misisipi siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Misisipi no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados ni una reforma estatal de nexo en licencias ocupacionales. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; las juntas tienen amplia discreción",
            "detail": "Misisipi no tiene una ley estatal de reforma de nexo en licencias ocupacionales a partir de 2026. La mayoría de las juntas de licencias de Misisipi exigen autoinformar una condena final dentro de 30 días. Las juntas tienen amplia discreción para denegar una licencia por antecedentes penales. Consulte a un abogado si una junta amenaza con una acción disciplinaria.",
            "source": "Miss. Code Ann. § 73-1-1 et seq."
          }
        },
        "MO": {
          "stateName": "Misuri",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Misuri siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Misuri no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "La Mo. Rev. Stat. § 324.011 (SB 262, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Misuri exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Mo. Rev. Stat. § 324.011 (SB 262, 2021)"
          }
        },
        "MT": {
          "stateName": "Montana",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Montana siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Montana no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "La Mont. Code Ann. § 37-1-203 (SB 212, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Montana exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Mont. Code Ann. § 37-1-203 (SB 212, 2021)"
          }
        },
        "NE": {
          "stateName": "Nebraska",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Nebraska siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Nebraska no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El Neb. Rev. Stat. § 71-8401 et seq. (LB 299, 2021) exige que las juntas de licencias apliquen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Nebraska exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Neb. Rev. Stat. § 71-8401 et seq. (LB 299, 2021)"
          }
        },
        "NV": {
          "stateName": "Nevada",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Nevada siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Nevada no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se requiere nexo (2017)",
            "detail": "El NRS § 622A.300 (AB 384, 2017) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Nevada exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "NRS § 622A.300 (AB 384, 2017)"
          }
        },
        "NH": {
          "stateName": "Nuevo Hampshire",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Nuevo Hampshire siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Nuevo Hampshire no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "La N.H. Rev. Stat. Ann. § 332-G:8 (2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Nuevo Hampshire exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "N.H. Rev. Stat. Ann. § 332-G:8 (2021)"
          }
        },
        "NJ": {
          "stateName": "Nueva Jersey",
          "housing": {
            "headline": "Ley de Vivienda de Oportunidad Justa de NJ (2021) — los propietarios no pueden preguntar sobre antecedentes penales antes de una oferta condicional",
            "detail": "La Ley de Vivienda de Oportunidad Justa estatal de Nueva Jersey (N.J. Stat. Ann. § 46:8-52 et seq., vigente desde 2022) prohíbe a los propietarios preguntar sobre antecedentes penales hasta después de hacer una oferta condicional de arrendamiento. Tras la oferta condicional, los propietarios deben aplicar una evaluación individualizada. Las autoridades de vivienda de Nueva Jersey también siguen las reglas federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes de cualquier desalojo de vivienda pública.",
            "source": "N.J. Stat. Ann. § 46:8-52 et seq. (Fair Chance in Housing Act, 2021); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El N.J. Stat. Ann. § 45:1-21.1 (2021) exige que las juntas de licencias apliquen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Nueva Jersey exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "N.J. Stat. Ann. § 45:1-21.1 (2021)"
          }
        },
        "NM": {
          "stateName": "Nuevo México",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Nuevo México siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Nuevo México no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "La NMSA 1978 § 61-1-34 (2019) exige que las juntas de licencias apliquen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Nuevo México exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "NMSA 1978 § 61-1-34 (2019)"
          }
        },
        "NY": {
          "stateName": "Nueva York",
          "housing": {
            "headline": "NYCHA da aviso de 30 días; usted tiene 10 días para solicitar una audiencia de queja",
            "detail": "La Autoridad de Vivienda de la Ciudad de Nueva York (NYCHA) debe entregar un aviso por escrito de terminación del contrato de arrendamiento al menos 30 días antes de la fecha de terminación. Un miembro del hogar tiene 10 días desde la recepción para solicitar una audiencia de queja. La Ley de Corrección de Nueva York, Artículo 23-A, también limita a los propietarios privados de negar vivienda por antecedentes penales sin una revisión individualizada.",
            "source": "NYCHA Grievance Procedures; N.Y. Correction Law §§ 750–754; N.Y. Exec. Law § 296(16)"
          },
          "license": {
            "headline": "Se aplica el Art. 23-A de la Ley de Corrección de NY; la mayoría de las juntas exigen informar dentro de 30 días de la condena",
            "detail": "El Artículo 23-A de la Ley de Corrección de Nueva York prohíbe la denegación automática de una licencia profesional basada únicamente en una condena previa. Las juntas deben aplicar una prueba de equilibrio de ocho factores. La mayoría de las juntas de licencias de NY exigen autoinformar una condena o adjudicación final dentro de 30 días. Un arresto sin condena generalmente no es informable, salvo que las reglas específicas de la junta indiquen lo contrario.",
            "source": "N.Y. Correction Law §§ 750–754"
          }
        },
        "NC": {
          "stateName": "Carolina del Norte",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Carolina del Norte siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Carolina del Norte no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "La N.C. Gen. Stat. § 93B-8.1 (HB 661, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Carolina del Norte exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "N.C. Gen. Stat. § 93B-8.1 (HB 661, 2021)"
          }
        },
        "ND": {
          "stateName": "Dakota del Norte",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Dakota del Norte siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Dakota del Norte no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El N.D. Cent. Code § 43-51-01 et seq. (SB 2344, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Dakota del Norte exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "N.D. Cent. Code § 43-51-01 et seq. (SB 2344, 2021)"
          }
        },
        "OH": {
          "stateName": "Ohio",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Ohio siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Ohio no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se aplica el estándar de relación directa",
            "detail": "El Ohio Rev. Code Ann. § 9.79 (SB 255, 2012; ampliado por HB 263, 2021) exige que las juntas de licencias apliquen un estándar de 'relación directa' antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Ohio exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Ohio Rev. Code Ann. § 9.79 (SB 255, 2012; HB 263, 2021)"
          }
        },
        "OK": {
          "stateName": "Oklahoma",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Oklahoma siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Oklahoma no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "El Okla. Stat. tit. 59 § 4100 et seq. (SB 1106, 2019) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Oklahoma exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Okla. Stat. tit. 59 § 4100 et seq. (SB 1106, 2019)"
          }
        },
        "OR": {
          "stateName": "Oregón",
          "housing": {
            "headline": "La Ley de Vivienda de Oportunidad Justa de Oregón (2021) restringe el uso de antecedentes penales a nivel estatal",
            "detail": "La Ley de Vivienda de Oportunidad Justa de Oregón (Or. Rev. Stat. § 90.303, vigente desde 2022) restringe cuándo los propietarios pueden usar antecedentes penales en decisiones de arrendamiento. Los propietarios no pueden preguntar sobre antecedentes penales hasta después de aceptar una solicitud de arrendamiento. Las autoridades de vivienda de Oregón también siguen las reglas federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes de cualquier desalojo de vivienda pública.",
            "source": "Or. Rev. Stat. § 90.303 (Fair Chance Housing Act, 2021); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "La Or. Rev. Stat. § 676.612 (HB 2009, 2019) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Oregón exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Or. Rev. Stat. § 676.612 (HB 2009, 2019)"
          }
        },
        "PA": {
          "stateName": "Pensilvania",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; Filadelfia tiene una ordenanza de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Pensilvania siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Filadelfia tiene una ordenanza de vivienda de oportunidad justa que restringe cuándo los propietarios pueden usar antecedentes penales. No existe ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4; 18 Pa. C.S. § 9125"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se requiere nexo (2020)",
            "detail": "El 63 Pa. C.S. § 3113 (SB 637, 2020) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Pensilvania exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "63 Pa. C.S. § 3113 (SB 637, 2020)"
          }
        },
        "RI": {
          "stateName": "Rhode Island",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Rhode Island siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Rhode Island no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2022)",
            "detail": "El R.I. Gen. Laws § 5-76-2 (2022) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Rhode Island exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "R.I. Gen. Laws § 5-76-2 (2022)"
          }
        },
        "SC": {
          "stateName": "Carolina del Sur",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Carolina del Sur siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Carolina del Sur no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados ni una reforma estatal de nexo en licencias ocupacionales. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; las juntas tienen amplia discreción",
            "detail": "Carolina del Sur no tiene una ley estatal de reforma de nexo en licencias ocupacionales a partir de 2026. La mayoría de las juntas de licencias de Carolina del Sur exigen autoinformar una condena final dentro de 30 días. Las juntas tienen amplia discreción para denegar una licencia por antecedentes penales. Consulte a un abogado si una junta amenaza con una acción disciplinaria.",
            "source": "S.C. Code Ann. § 40-1-110 et seq."
          }
        },
        "SD": {
          "stateName": "Dakota del Sur",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Dakota del Sur siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Dakota del Sur no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El SDCL § 36-2A-9 (SB 72, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Dakota del Sur exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "SDCL § 36-2A-9 (SB 72, 2021)"
          }
        },
        "TN": {
          "stateName": "Tennessee",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Tennessee siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Tennessee no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "El Tenn. Code Ann. § 62-76-101 et seq. (HB 261, 2019) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Tennessee exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Tenn. Code Ann. § 62-76-101 et seq. (HB 261, 2019)"
          }
        },
        "TX": {
          "stateName": "Texas",
          "housing": {
            "headline": "Las PHA generalmente dan aviso por escrito de 14 días según las reglas del HUD; no existe una ley estatal de oportunidad justa",
            "detail": "Las autoridades de vivienda de Texas siguen los requisitos mínimos de aviso del HUD federal. La mayoría entrega un aviso por escrito de 14 días antes de una terminación del contrato relacionada con actividad delictiva. Texas no tiene una ley estatal de vivienda de oportunidad justa, por lo que el plan administrativo de cada PHA rige los casos discrecionales. Comuníquese con su autoridad de vivienda lo antes posible después de un arresto — antes de que se emita cualquier aviso formal.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de una condena final",
            "detail": "El Código de Ocupaciones de Texas, Capítulo 53, prohíbe la denegación automática de una licencia por una condena previa. Las juntas deben aplicar una prueba de equilibrio de siete factores. La mayoría de las juntas de licencias de Texas (médica, enfermería, docencia) exigen autoinformar una condena dentro de 30 días después de que sea firme. Un arresto por sí solo generalmente no es un evento informable, salvo que el estatuto específico de la junta lo indique.",
            "source": "Tex. Occ. Code §§ 53.021–53.025"
          }
        },
        "UT": {
          "stateName": "Utah",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Utah siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Utah no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2020)",
            "detail": "El Utah Code Ann. § 58-1-304 (SB 34, 2020) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Utah exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Utah Code Ann. § 58-1-304 (SB 34, 2020)"
          }
        },
        "VT": {
          "stateName": "Vermont",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Vermont siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Vermont no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2019)",
            "detail": "El 26 V.S.A. § 3105 (2019) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Vermont exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "26 V.S.A. § 3105 (2019)"
          }
        },
        "VA": {
          "stateName": "Virginia",
          "housing": {
            "headline": "Las PHA siguen las reglas del HUD; algunas localidades tienen protecciones de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Virginia siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Algunas localidades de Virginia (incluida Alejandría) tienen protecciones de vivienda de oportunidad justa para propietarios privados. No existe ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto.",
            "source": "HUD 24 C.F.R. § 966.4; Va. Code Ann. § 36-96.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El Va. Code Ann. § 54.1-204 (SB 1127, 2021) exige que las juntas de licencias apliquen una evaluación de nexo individualizada antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Virginia exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Va. Code Ann. § 54.1-204 (SB 1127, 2021)"
          }
        },
        "WA": {
          "stateName": "Washington",
          "housing": {
            "headline": "La Ley de Vivienda de Oportunidad Justa de WA (2018) restringe el uso de antecedentes penales a nivel estatal",
            "detail": "La Ley de Vivienda de Oportunidad Justa de Washington (RCW 59.18.580, vigente desde 2018) restringe cuándo los propietarios pueden usar antecedentes penales en decisiones de arrendamiento. Aplica a propietarios con 3 o más unidades en las jurisdicciones aplicables; Seattle tiene protecciones más amplias. Las autoridades de vivienda de Washington también siguen las reglas federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes de cualquier desalojo de vivienda pública.",
            "source": "RCW 59.18.580 (Fair Chance Housing Act, 2018); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El RCW 18.185.020 (SB 5046, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Washington exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "RCW 18.185.020 (SB 5046, 2021)"
          }
        },
        "WV": {
          "stateName": "Virginia Occidental",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Virginia Occidental siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Virginia Occidental no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El W. Va. Code § 30-1-7a (SB 97, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Virginia Occidental exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "W. Va. Code § 30-1-7a (SB 97, 2021)"
          }
        },
        "WI": {
          "stateName": "Wisconsin",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa para propietarios privados",
            "detail": "Las autoridades de vivienda de Wisconsin siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Wisconsin no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; se aplica el estándar de relación sustancial",
            "detail": "La Wis. Stat. § 111.335 (modificada en 2016) exige que las juntas de licencias apliquen un estándar de 'relación sustancial' antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Wisconsin exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Wis. Stat. § 111.335 (amended 2016)"
          }
        },
        "WY": {
          "stateName": "Wyoming",
          "housing": {
            "headline": "Las PHA siguen las reglas federales del HUD; no existe ley estatal de vivienda de oportunidad justa",
            "detail": "Las autoridades de vivienda de Wyoming siguen los requisitos mínimos federales del HUD — aviso por escrito y oportunidad de audiencia de queja antes del desalojo. Wyoming no tiene una ley estatal de vivienda de oportunidad justa para propietarios privados. Comuníquese con su autoridad de vivienda de inmediato tras cualquier arresto; el plan administrativo de cada PHA rige los casos discrecionales.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "La mayoría de las juntas exigen informar dentro de 30 días de la condena; rige la reforma de nexo (2021)",
            "detail": "El Wyo. Stat. Ann. § 33-1-120 (SF 84, 2021) exige que las juntas de licencias apliquen una prueba de nexo antes de denegar una licencia por antecedentes penales. La mayoría de las juntas de Wyoming exigen autoinformar una condena final dentro de 30 días. Los arrestos sin condena generalmente no son informables.",
            "source": "Wyo. Stat. Ann. § 33-1-120 (SF 84, 2021)"
          }
        }
      }
    },
    "stateRules": {
      "heading": "Leyes de {{stateName}}",
      "subheading": "Estas reglas aplican después de una condena, no solo por un arresto. Verificadas con fuentes primarias.",
      "voting": "Derecho al voto",
      "btb": "Contratación (Bandera roja eliminada)",
      "benefits": "Prohibición por condena de drogas (SNAP/TANF)",
      "housing": "Ley de vivienda justa",
      "verifiedOn": "Verificado {{date}}",
      "mediumConfidenceNote": "Basado en fuentes secundarias — confirme con el estatuto vigente antes de depender de esto.",
      "noStateData": "Los datos específicos para su estado aún no están en nuestra base de datos. Visite ccresourcecenter.org para las reglas actuales.",
      "votingStatus": {
        "incarcerated": "Puede votar mientras está encarcelado",
        "on_release": "Se restaura al ser liberado",
        "parole_complete": "Se restaura tras la libertad condicional",
        "supervision_complete": "Debe completar toda la supervisión",
        "waiting_period": "Período de espera después de la supervisión",
        "application_required": "Se requiere solicitud",
        "permanent_bar": "Prohibición permanente (algunos delitos)"
      },
      "btbStatus": {
        "private_also": "Aplica a todos los empleadores",
        "public_only": "Solo empleadores públicos",
        "none": "Sin ley estatal"
      },
      "snapStatus": {
        "no_ban": "Sin prohibición por condena de drogas",
        "modified": "Restricciones parciales aplican",
        "full_ban": "Prohibición de por vida para delitos graves de drogas"
      },
      "housingStatus": {
        "yes": "Ley estatal de vivienda justa",
        "no": "Sin ley estatal (aplican reglas federales)"
      }
    }
  },
  "howTo": {
    "design": {"title": "Empiece con lo que necesita ahora.", "screenshot": "Abrir captura a tamaño completo (nueva pestaña)"},
    "pageTitle": "Guía de Navegación",
    "pageSubtitle": "Encuentre recursos legales, entienda sus derechos y obtenga el apoyo que necesita",
    "hero": {
      "title": "¿Por dónde quiere comenzar?",
      "subtitle": "OpenDefender tiene cinco caminos principales. La mayoría de las personas usa más de uno. Elija según dónde se encuentre ahora.",
      "pills": {
        "first24": "Primeras 24 Horas",
        "caseGuidance": "Orientación de Caso",
        "lifeSupport": "Vida y Familia",
        "immigration": "Inmigración",
        "familySupport": "Amigos y Familia"
      }
    },
    "paths": {
      "path1": {
        "badge": "Recién arrestado o recién liberado",
        "headline": "Primeras 24 Horas Tras el Arresto",
        "subhead": "Las decisiones tomadas en el primer día marcan el curso de todo el caso. Esta guía lo lleva por cada paso desde el momento del arresto hasta su primera comparecencia en el tribunal.",
        "bullet1": "Guía de 7 pasos: arresto, procesamiento, llamadas, fianza, abogado, audiencia",
        "bullet2": "Localizador de reclusos por estado — los 50 estados más instalaciones federales",
        "bullet3": "Guiones para llamadas desde la cárcel",
        "bullet4": "Cuándo comienza realmente su derecho a un abogado, según el estado",
        "cta": "Abrir Primeras 24 Horas"
      },
      "path2": {
        "badge": "Entienda el proceso para sus cargos",
        "headline": "Hoja de Ruta del Caso",
        "subhead": "Seleccione su estado, tipo de cargo y en qué parte del proceso se encuentra. Obtenga un resumen en lenguaje claro de lo que suele ocurrir en cada etapa, qué significan los cargos y qué suele importar más.",
        "bullet1": "Seleccione su estado, tipo de cargo y etapa del caso",
        "bullet2": "Explica los cargos y las penas típicas en lenguaje sencillo",
        "bullet3": "Describe lo que los tribunales suelen buscar en su etapa",
        "bullet4": "La información se verifica con bases de datos legales verificadas",
        "cta": "Ver Hoja de Ruta del Caso"
      },
      "path3": {
        "badge": "La vida no se detiene mientras su caso está pendiente",
        "headline": "Recursos de Vida y Familia",
        "subhead": "Un caso legal afecta cada parte de su vida. Estos recursos ayudan con empleo, finanzas, vivienda, salud mental y más — para que pueda mantenerse estable mientras su caso avanza.",
        "bullet1": "Derechos laborales cuando enfrenta cargos o después de una condena",
        "bullet2": "Asistencia financiera de emergencia y fondos de fianza",
        "bullet3": "Recursos gratuitos de apoyo para la salud mental",
        "bullet4": "Estabilidad de vivienda, cuidado infantil y ayuda de transporte",
        "cta": "Ver Apoyo para la Vida"
      },
      "path4": {
        "badge": "Preocupaciones de inmigración o familia de estatus mixto",
        "headline": "Derechos de Inmigración",
        "subhead": "La ley de inmigración opera en un calendario y sistema legal completamente diferente al derecho penal. Ya sea que enfrente un encuentro con ICE, deportación, o tenga familiares en riesgo — estos derechos aplican a todas las personas en los EE. UU.",
        "bullet1": "Derechos durante encuentros y redadas de ICE — ciudadanos y no ciudadanos por igual",
        "bullet2": "Defensa contra la deportación y su derecho a una audiencia",
        "bullet3": "Orientación para familias de estatus mixto",
        "bullet4": "Orientación de inmigración impulsada por IA en inglés, español y chino",
        "cta": "Orientación de Inmigración"
      },
      "path5": {
        "badge": "Ayudando a alguien que fue arrestado",
        "headline": "Apoyo para Amigos y Familia",
        "subhead": "Cuando alguien que le importa es arrestado, usted puede ser el recurso más importante que tienen en las primeras horas. Esta guía cubre cómo encontrarlos, qué puede hacer legalmente y cómo apoyarlos sin empeorar su situación.",
        "bullet1": "Localizador de reclusos por estado — encuentre a cualquier persona bajo custodia local, estatal o federal",
        "bullet2": "Qué decir (y no decir) en llamadas grabadas de la cárcel",
        "bullet3": "Cómo conseguirles representación legal antes de la audiencia de fianza",
        "bullet4": "Entender las condiciones de fianza y cómo pagarla",
        "cta": "Abrir Guía Familiar"
      }
    },
    "flow": {
      "label": "Ejemplo de Recorrido",
      "title": "Vea cómo los caminos trabajan juntos",
      "subtitle": "La mayoría de las personas usa más de un camino. Así es como María usó OpenDefender durante un caso de DUI.",
      "step1": {
        "time": "Día 0",
        "path": "Primeras 24 Horas",
        "action": "María es arrestada. Abre Primeras 24 Horas en el teléfono de su esposo.",
        "detail": "Lee el Paso 1: guardar silencio, pedir un abogado. Aprende que el procesamiento tarda 2–4 horas y qué esperar en la audiencia de fianza."
      },
      "step2": {
        "time": "Día 1",
        "path": "Orientación Personalizada",
        "action": "Liberada bajo fianza. María usa Orientación de Caso para entender el cargo de DUI.",
        "detail": "La IA explica el cargo, las posibles penas y que puede haber un programa de diversión para el primer delito en su estado."
      },
      "step3": {
        "time": "Semana 1",
        "path": "Apoyo para la Vida",
        "action": "María se preocupa por perder su trabajo y pagar la renta mientras su caso está pendiente.",
        "detail": "El Centro de Apoyo la conecta con una clínica de derechos laborales y asistencia de alquiler de emergencia en su condado."
      },
      "step4": {
        "time": "Mes 2",
        "path": "Orientación Personalizada",
        "action": "Se acerca la fecha del tribunal. Pregunta qué esperar en la audiencia de presentación.",
        "detail": "La orientación explica el cronograma, las opciones de acuerdo y cómo hablar con su defensor público."
      }
    },
    "familyNote": {
      "label": "Para Amigos y Familia",
      "title": "Lo que hizo su familia en paralelo",
      "subtitle": "Al mismo tiempo, el esposo de María usó OpenDefender para ayudar desde afuera.",
      "step1": {
        "time": "Día 0",
        "path": "Amigos y Familia",
        "action": "Recibe la llamada. Abre la guía de Amigos y Familia.",
        "detail": "Encuentra en qué cárcel está con el localizador de reclusos. Aprende su número de fichaje y que las llamadas grabadas no deben discutir el caso."
      },
      "step2": {
        "time": "Día 1",
        "path": "Amigos y Familia",
        "action": "Paga la fianza y contacta la oficina del defensor público.",
        "detail": "Aprende la diferencia entre un bono de fianza y un pago en efectivo. Pregunta al defensor público sobre la fecha de la audiencia y qué llevar."
      }
    },
    "inventory": {
      "title": "Directorio Completo del Sitio",
      "subtitle": "Cada página en OpenDefender, organizada por lo que necesita"
    },
    "collateralConsequences": "Consecuencias Colaterales",
    "collateralConsequencesDesc": "Consecuencias ocultas de una condena más allá de la sentencia",
    "reputation": "Reputación y Verificación de Antecedentes",
    "reputationDesc": "Gestión del impacto de la verificación de antecedentes después de un arresto o condena",
    "reentry": "Recursos de Reinserción",
    "reentryDesc": "Restauración de identificación, vivienda, empleo y derechos de voto tras la encarcelación",
    "rightToCounsel": "Derecho a un Abogado",
    "rightToCounselDesc": "Cuándo comienza su derecho a un abogado, cómo invocarlo y la brecha crítica antes de la lectura de cargos.",
    "warrants": "Órdenes y Sus Derechos",
    "warrantsDesc": "Órdenes de registro, órdenes de arresto y cómo identificar un documento administrativo de ICE.",
    "housing": "Apoyo de Vivienda",
    "housingDesc": "Asistencia de vivienda para inquilinos, propietarios con dificultades hipotecarias y personas con inestabilidad habitacional.",
    "familyCare": "Apoyo para el Cuidado Familiar",
    "familyCareDesc": "Recursos para cuidar a hijos y dependientes mientras navega el sistema legal.",
    "personalHealth": "Apoyo de Salud Personal",
    "personalHealthDesc": "Manejo de necesidades de salud durante su caso, incluyendo medicamentos, seguro médico y citas.",
    "immigrationGuidance": "Orientación sobre Inmigración",
    "immigrationGuidanceDesc": "Derechos durante encuentros con ICE, redadas en el trabajo, audiencias de fianza y aplicación de leyes migratorias.",
    "privacyLabel": "Privacidad Primero:",
    "privacyText": "Usamos una cookie de 6 horas y registros temporales de caso en memoria. Consulte la Política de Privacidad.",
    "sections": {
      "getHelp": {
        "title": "Obtener Ayuda",
        "description": "Comience aquí si necesita orientación sobre su situación",
        "caseGuidance": {
          "title": "Orientación Personalizada de Caso",
          "description": "Obtenga orientación legal personalizada según sus cargos y jurisdicción."
        },
        "aiChat": {
          "title": "Chat Legal con IA",
          "description": "Haga preguntas legales y obtenga respuestas en lenguaje sencillo de nuestro asistente de IA."
        },
        "immigrationRights": {
          "title": "Derechos de Inmigración",
          "description": "Conozca sus derechos durante encuentros con ICE y procedimientos de deportación."
        },
        "documentSummarizer": {
          "title": "Resumen de Documentos",
          "description": "Suba un documento legal y obtenga un resumen en lenguaje sencillo."
        },
        "letterGenerator": {
          "title": "Generador de Cartas",
          "description": "Genere una carta personalizada para su empleador, arrendador o compañía de servicios según su situación específica."
        },
        "first24Hours": {
          "title": "Sus Primeras 24 Horas",
          "description": "Guía paso a paso desde el arresto hasta su primera comparecencia en el tribunal."
        }
      },
      "knowYourRights": {
        "title": "Conozca Sus Derechos",
        "description": "Comprenda sus protecciones legales",
        "constitutionalRights": {
          "title": "Derechos Constitucionales",
          "description": "Derechos Miranda, derechos durante el arresto y en el tribunal."
        },
        "caseTimeline": {
          "title": "Línea de Tiempo Interactiva del Caso",
          "description": "Recorra las 7 etapas de un caso penal desde el arresto hasta la apelación."
        },
        "quickReference": {
          "title": "Tarjetas de Referencia Rápida",
          "description": "Tarjetas de derechos imprimibles para encuentros con la policía y comparecencias en tribunal."
        },
        "criminalJusticeProcess": {
          "title": "Proceso de Justicia Penal",
          "description": "Línea de tiempo desde el arresto hasta la sentencia."
        },
        "searchSeizure": {
          "title": "Derechos de Registro e Incautación",
          "description": "Derechos de la Cuarta Enmienda durante paradas policiales."
        },
        "friendsFamily": {
          "title": "Ayudando a Amigos y Familia",
          "description": "Apoye a alguien que ha sido arrestado."
        },
        "mockQA": {
          "title": "Práctica de Preguntas y Respuestas",
          "description": "Practique respondiendo preguntas que podría enfrentar en procedimientos judiciales."
        },
        "familyToolkit": {
          "title": "Kit de Herramientas para Amigos y Familiares",
          "description": "Herramientas prácticas para familias que apoyan a un ser querido en el proceso legal."
        }
      },
      "findResources": {
        "title": "Encontrar Recursos",
        "description": "Conéctese con servicios de apoyo legal",
        "resourcesHub": {
          "title": "Centro de Recursos",
          "description": "Explore todos los recursos legales, guías y servicios de apoyo."
        },
        "publicDefenders": {
          "title": "Encontrar Defensores Públicos",
          "description": "Busque por código postal representación legal gratuita."
        },
        "legalAid": {
          "title": "Organizaciones de Ayuda Legal",
          "description": "Servicios legales gratuitos o de bajo costo en su área."
        },
        "diversionPrograms": {
          "title": "Programas de Diversión",
          "description": "Opciones alternativas de sentencia como tribunales de drogas."
        },
        "recordExpungement": {
          "title": "Limpieza de Antecedentes",
          "description": "Aprenda sobre el sellado de antecedentes penales."
        },
        "recordClearanceScreener": {
          "title": "Evaluador de Elegibilidad para Limpieza de Antecedentes",
          "description": "Verifique si puede calificar para sellar o expungir su expediente."
        }
      },
      "lifeSupport": {
        "title": "Recursos de Apoyo para la Vida",
        "description": "Ayuda práctica para los desafíos que vienen con un caso penal",
        "supportHub": {
          "title": "Centro de Recursos de Apoyo",
          "description": "Explore todas las categorías de apoyo en un solo lugar."
        },
        "employment": {
          "title": "Ayuda con Empleo",
          "description": "Apoyo en búsqueda de trabajo, ayuda con currículum y derechos laborales."
        },
        "finances": {
          "title": "Asistencia Financiera",
          "description": "Fondos de emergencia, ayuda con presupuesto y programas de beneficios."
        },
        "courtLogistics": {
          "title": "Logística del Tribunal",
          "description": "Qué esperar, qué llevar y cómo prepararse para el tribunal."
        },
        "mentalHealth": {
          "title": "Apoyo de Salud Mental",
          "description": "Líneas de crisis, recursos de consejería y manejo del estrés."
        },
        "transportation": {
          "title": "Ayuda con Transporte",
          "description": "Cómo llegar al tribunal, información de transporte público y programas de viaje."
        },
        "childcare": {
          "title": "Recursos de Cuidado Infantil",
          "description": "Encontrar cuidado infantil durante fechas de tribunal y citas legales."
        },
        "pdIntakeForm": {
          "title": "Formulario de Admisión para Defensor Público",
          "description": "Prepare su información personal, laboral y de caso antes de su primera reunión con el defensor."
        },
        "courtDateGuide": {
          "title": "Guía para la Fecha de Audiencia",
          "description": "Confirme su audiencia, configure recordatorios y sepa exactamente qué traer."
        },
        "bailPreparation": {
          "title": "Lista de Verificación para Preparación de Fianza",
          "description": "Documentos y pasos para prepararse para su audiencia de fianza."
        }
      },
      "reference": {
        "title": "Referencia",
        "description": "Busque términos legales y ubicaciones",
        "legalGlossary": {
          "title": "Glosario Legal",
          "description": "Definiciones en lenguaje sencillo de términos legales."
        },
        "courtLocator": {
          "title": "Localizador de Tribunales",
          "description": "Encuentre direcciones y contactos de tribunales."
        },
        "statuteLookup": {
          "title": "Búsqueda de Leyes",
          "description": "Busque leyes estatales y federales."
        },
        "documentLibrary": {
          "title": "Biblioteca de Documentos",
          "description": "Formularios legales, plantillas y guías."
        },
        "howItWorks": {
          "title": "Cómo Funciona",
          "description": "Vea cómo los cinco caminos de OpenDefender encajan y por dónde empezar."
        },
        "dataSources": {
          "title": "Fuentes de Datos",
          "description": "De dónde proviene nuestra orientación legal y cómo la verificamos."
        }
      },
      "attorneyTools": {
        "title": "Herramientas para Abogados",
        "description": "Recursos para abogados licenciados que representan clientes",
        "attorneyPortal": {
          "title": "Portal de Abogados",
          "description": "Acceso verificado para abogados a 28 plantillas de documentos para casos penales y de inmigración."
        },
        "courtRecords": {
          "title": "Búsqueda de Registros Judiciales",
          "description": "Busque documentos de tribunales federales vía PACER/RECAP."
        },
        "forAdvocates": {
          "title": "Para Defensores",
          "description": "Herramientas para trabajadores de casos, trabajadores sociales y defensores legales."
        },
        "mitigationBuilder": {
          "title": "Constructor de Mitigación",
          "description": "Herramienta asistida por IA para construir una narrativa de mitigación convincente."
        },
        "intakeChecklist": {
          "title": "Lista de Verificación de Admisión",
          "description": "Cuestionario de admisión estructurado para defensores y trabajadores de casos."
        }
      },
      "immigration": {
        "title": "Inmigración",
        "description": "Derechos y recursos para inmigrantes y familias de estatus mixto",
        "overview":         { "title": "Orientación sobre Inmigración",              "description": "Derechos durante encuentros con el ICE, cumplimiento y procedimientos de deportación." },
        "knowYourRights":   { "title": "Conozca Sus Derechos (Inmigración)",         "description": "Sus derechos independientemente de su ciudadanía o estatus migratorio." },
        "findAttorney":     { "title": "Encontrar un Abogado de Inmigración",        "description": "Localice representación legal de inmigración cerca de usted." },
        "findDetained":     { "title": "Encontrar a una Persona Detenida",           "description": "Localice a alguien detenido por ICE o en custodia federal de inmigración." },
        "afterDeportation": { "title": "Después de la Deportación",                  "description": "Ayuda para familias separadas por deportación a ambos lados de la frontera." },
        "workplaceRaids":   { "title": "Redadas en el Lugar de Trabajo",             "description": "Sus derechos si el ICE entra a su lugar de trabajo." },
        "raidsToolkit":     { "title": "Kit de Herramientas para Redadas",           "description": "Tarjetas de derechos y guías de respuesta para redadas del ICE." },
        "bondHearings":     { "title": "Audiencias de Fianza",                       "description": "Cómo funcionan las audiencias de fianza de inmigración y cómo prepararse." },
        "dacaTps":          { "title": "DACA y TPS",                                 "description": "Información sobre Acción Diferida para los Llegados en la Infancia y Estado de Protección Temporal." },
        "familyPlanning":   { "title": "Planificación Familiar",                     "description": "Orientación para familias de estatus mixto que navegan el cumplimiento de inmigración." }
      },
      "developersPartners": {
        "title": "Desarrolladores y Socios",
        "description": "Herramientas de integración para organizaciones y desarrolladores",
        "apiDocs": {
          "title": "Documentación de API",
          "description": "API REST pública v1 para acceder a datos legales, cargos y programas."
        },
        "widgets": {
          "title": "Componentes Integrables",
          "description": "Agregue búsqueda legal y consulta de cargos a su propio sitio web."
        }
      }
    }
  },
  "resources": {
    "design": {
      "heading": "Encuentre ayuda legal. Empiece cerca de casa.",
      "kind": "¿Qué tipo de ayuda busca?",
      "zip": "Código postal",
      "beforeTitle": "Encuentre el apoyo adecuado.",
      "beforeText": "Cada oficina tiene su propia área de servicio y proceso de admisión. Contacte a la organización para confirmar los requisitos de elegibilidad, los asuntos que atiende y su disponibilidad.",
      "immigration": "¿Tiene inquietudes sobre inmigración?",
      "tools": "Herramientas prácticas",
      "court": "Localizador de tribunales",
      "glossary": "Glosario legal",
      "records": "Registros judiciales",
      "diversion": "Programas de desvío",
      "recordRelief": "Eliminación de antecedentes",
      "summarizer": "Resumen de documentos"
    },
    "hero": {
      "title": "Recursos Legales",
      "subtitle": "Herramientas e información para ayudarle a navegar el sistema legal",
      "nextStep": "Buscar ayuda por código postal"
    },
    "legalAid": {
      "title": "Organizaciones de Asistencia Legal",
      "description": "Encuentre organizaciones de asistencia legal sin fines de lucro que brindan ayuda legal gratuita o de bajo costo en su comunidad."
    },
    "publicDefender": {
      "title": "Encontrar un Defensor Público",
      "description": "Busque oficinas de defensores públicos en su área por código postal para encontrar información de contacto y aprender sobre el proceso de nombramiento de abogado de oficio."
    },
    "courtLocator": {
      "title": "Encontrar Tribunales Locales",
      "description": "Localice tribunales en su área, encuentre direcciones, números de teléfono e indicaciones a los juzgados."
    },
    "courtRecords": {
      "title": "Encontrar Registros Judiciales",
      "description": "Acceda a registros judiciales públicos, información de casos y recursos de PACER para tribunales federales y estatales."
    },
    "glossary": {
      "title": "Glosario Legal",
      "description": "Comprenda la terminología legal con nuestro glosario completo de términos utilizados comúnmente en procedimientos penales."
    },
    "diversionPrograms": {
      "title": "Programas de Desviación",
      "description": "Explore programas alternativos de sentencia que pueden ayudarle a evitar el procesamiento penal tradicional y los antecedentes criminales."
    },
    "expungement": {
      "title": "Eliminación de Antecedentes",
      "description": "Conozca los requisitos de elegibilidad y el proceso para limpiar su expediente criminal en su estado."
    },
    "documentSummarizer": {
      "title": "Resumidor de Documentos",
      "description": "Cargue documentos para procesamiento temporal y resúmenes de IA. El texto se envía a Anthropic según lo divulgado."
    },
    "sections": {
      "legalHelp": {
        "title": "Encontrar Ayuda Legal",
        "description": "Representación legal gratuita y de bajo costo cerca de usted"
      },
      "courts": {
        "title": "Tribunales y Registros",
        "description": "Localice juzgados y busque registros judiciales públicos"
      },
      "info": {
        "title": "Información Legal",
        "description": "Guías de referencia, glosario y explicaciones del proceso"
      },
      "tools": {
        "title": "Herramientas",
        "description": "Herramientas impulsadas por IA para ayudarle a entender sus documentos"
      }
    },
    "needHelp": {
      "title": "¿Necesita Orientación Personalizada?",
      "description": "Nuestra herramienta de orientación de casos puede ayudarle a entender su situación específica y proporcionar información adaptada a sus cargos y jurisdicción.",
      "cta": "Obtener Orientación de Caso"
    }
  },
  "afterDeportation": {
    "breadcrumb": "Después de la Deportación",
    "heroTitle": "Después de la Deportación: Ayuda para Familias",
    "heroTagline": "Pasos prácticos para personas en ambos lados",
    "heroSubtitle": "Cuando se lleva a cabo una orden de deportación, típicamente separa a una familia en dos situaciones diferentes al mismo tiempo. Esta página tiene información práctica para la persona que fue deportada y para la familia que permanece en los EE.UU.",
    "sidebar": {
      "onThisPage": "En esta página",
      "overview": "Resumen",
      "ifDeported": "Si Usted Fue Deportado",
      "first72": "Primeras 72 horas",
      "grewUpInUs": "Si creció aquí",
      "documents": "Obtener documentos",
      "money": "Recibir dinero",
      "familyInUs": "Si la Familia Está en los EE.UU.",
      "contact": "Mantenerse en contacto",
      "financial": "Finanzas de emergencia",
      "children": "Hijos y escuela",
      "legalNext": "Próximos pasos legales",
      "organizations": "Organizaciones",
      "faq": "Preguntas Frecuentes",
      "quickLinks": "Enlaces rápidos",
      "immigrationGuidance": "Orientación de Inmigración",
      "lifeFamily": "Vida y Familia",
      "findLawyer": "Encontrar un Abogado"
    },
    "overview": {
      "title": "Resumen",
      "body": "Esta página cubre las consecuencias prácticas de la deportación, no el proceso legal en sí. Se aplica independientemente de cómo ocurrió la deportación. Las personas que enfrentan esta situación a menudo enfrentan dos desafíos simultáneos: la persona deportada necesita orientarse en un nuevo lugar, y la familia que permanece enfrenta interrupciones financieras y logísticas."
    },
    "ifDeported": {
      "sectionTitle": "Si Usted Fue Deportado",
      "first72": {
        "title": "Primeras 72 Horas",
        "step1Title": "Encontrar comunicación",
        "step1Body": "Las bibliotecas, iglesias, albergues y casas del migrante típicamente ofrecen wifi gratuito. WhatsApp, Signal y Google Voice funcionan internacionalmente por wifi sin costo.",
        "step2Title": "Contactar la Embajada o Consulado de EE.UU. más cercano",
        "step2Body": "Pueden ayudar a los familiares ciudadanos estadounidenses a comunicarse con usted y pueden conectarlo con recursos de repatriación si aplica.",
        "step3Title": "Contactar un albergue para migrantes",
        "step3Body": "Las Casas del Migrante y albergues similares están presentes en la mayoría de las ciudades importantes de México y Centroamérica. Típicamente ofrecen alojamiento de emergencia, comida, orientación y ayuda para localizar servicios. No se requiere estatus migratorio para usarlos.",
        "step4Title": "Comunicarse con Al Otro Lado",
        "step4Body": "Si fue deportado a México o Centroamérica, Al Otro Lado tiene personal y apoyo legal en ambos lados de la frontera. Trabajan específicamente con residentes de EE.UU. a largo plazo que fueron deportados."
      },
      "grewUpInUs": {
        "title": "Si Creció en los EE.UU.",
        "body": "Algunas personas son deportadas a países en los que vivieron brevemente o en los que nunca vivieron como adultos. Las personas en esta situación típicamente enfrentan desafíos como barreras de idioma, falta de redes sociales y desconocimiento de los sistemas locales. Organizaciones como Al Otro Lado trabajan específicamente con residentes de EE.UU. a largo plazo que fueron deportados y pueden ayudar con orientación, acceso a idiomas y conexión con servicios locales. La Embajada de EE.UU. a veces puede referir a servicios de intérpretes."
      },
      "documents": {
        "title": "Obtener Documentos",
        "item1": "Su acta de nacimiento del país de nacimiento es el documento fundamental para establecer identidad en ese país. La oficina del registro civil emite copias certificadas.",
        "item2": "Si tiene hijos nacidos en EE.UU., sus actas de nacimiento o pasaportes estadounidenses establecen esa relación y pueden ser relevantes para futuros procesos.",
        "item3": "Para México: la Secretaría de Relaciones Exteriores (SRE) puede ayudar a los ciudadanos mexicanos a obtener documentación consular incluso si no tienen acta de nacimiento.",
        "note": "Los documentos exactos necesarios varían por país. La oficina del registro civil local o un albergue para migrantes puede asesorar sobre el proceso específico."
      },
      "money": {
        "title": "Recibir Dinero de Familiares en los EE.UU.",
        "item1": "Western Union, MoneyGram y Remitly ofrecen transferencias internacionales con retiro en efectivo en farmacias, tiendas de conveniencia y bancos en la mayoría de los países.",
        "item2": "Wise (anteriormente TransferWise) típicamente tiene tarifas más bajas para transferencias regulares y deposita directamente en una cuenta bancaria.",
        "item3": "El retiro en efectivo requiere una identificación gubernamental. Su acta de nacimiento o cualquier documento con foto y nombre generalmente se acepta para comenzar.",
        "item4": "Las criptomonedas y monedas estables (como USDC o USDT) son utilizadas por algunas personas en esta situación para transferencias internacionales, especialmente donde los servicios tradicionales tienen un alcance limitado. Las personas que consideran esta opción típicamente revisan los términos de las plataformas que usan. Las leyes que regulan las transacciones de criptomonedas varían tanto en los EE.UU. como en el país de destino, y esas diferencias pueden afectar cómo se tratan las transferencias."
      }
    },
    "familyInUs": {
      "sectionTitle": "Si Su Familia Está en los EE.UU.",
      "contact": {
        "title": "Mantenerse en Contacto",
        "item1": "WhatsApp y Signal son aplicaciones gratuitas de mensajería y llamadas internacionales que funcionan por wifi. Signal utiliza cifrado de extremo a extremo, lo que significa que los mensajes y llamadas solo pueden ser leídos por el remitente y el destinatario. Si aún no tiene un número para la persona deportada, pídales que lo contacten por wifi tan pronto como lleguen a un albergue o biblioteca.",
        "item2": "Al Otro Lado tiene una línea de reunificación familiar específicamente para contacto transfronterizo después de la deportación.",
        "item3": "El consulado del país de destino de su familiar en los EE.UU. a veces puede ayudar con la localización familiar en las horas inmediatas después de la deportación.",
        "item4": "Google Voice proporciona un número de teléfono de EE.UU. gratuito que puede recibir llamadas internacionales por wifi. Esto es útil si la persona deportada aún no tiene una SIM local."
      },
      "financial": {
        "title": "Ayuda Financiera de Emergencia",
        "item1": "211 (llamar o enviar mensaje de texto): conecta con asistencia financiera de emergencia local, bancos de alimentos, ayuda de alquiler y asistencia de servicios públicos. Disponible en todo EE.UU.",
        "item2": "SNAP (asistencia alimentaria): los hijos ciudadanos estadounidenses en familias de estatus mixto típicamente siguen siendo elegibles para los beneficios de SNAP incluso después de que un padre sea deportado. La elegibilidad se basa en el estatus del niño, no del padre.",
        "item3": "Los programas de asistencia de alquiler de emergencia existen en la mayoría de los condados. Busque a través de la Coalición Nacional de Vivienda para Personas de Bajos Ingresos (nlihc.org) o llame al 211.",
        "item4": "Las redes de ayuda mutua local y las fundaciones comunitarias a menudo mantienen fondos de respuesta rápida para familias en crisis. Buscar el nombre de su ciudad más 'mutual aid' o 'immigrant community fund' a menudo muestra opciones locales."
      },
      "children": {
        "title": "Hijos y Escuela",
        "item1": "Los hijos nacidos en EE.UU. tienen derecho a permanecer en los EE.UU. y a continuar asistiendo a la escuela pública. En general, las escuelas no pueden preguntar sobre el estatus migratorio de un estudiante o padre.",
        "item2": "Si un hijo nacido en EE.UU. no tiene cuidador en los EE.UU. después de que un padre sea deportado, el consejero escolar puede conectar a la familia con recursos de bienestar infantil y apoyo.",
        "item3": "Los hijos que eligen acompañar a un padre deportado al extranjero típicamente conservan su ciudadanía estadounidense. Pueden regresar a los EE.UU. en cualquier momento como ciudadanos estadounidenses.",
        "item4": "Si un no-padre está cuidando a un hijo nacido en EE.UU. después de la deportación, una carta de tutela o poder notarial del padre es típicamente útil para la inscripción escolar y las decisiones médicas. Una organización local de ayuda legal puede ayudar a preparar estos documentos."
      },
      "legalNext": {
        "title": "Posibles Próximos Pasos Legales",
        "item1": "Algunas familias exploran opciones legales después de la deportación. Estas pueden incluir mociones para reabrir, apelaciones o exenciones por dificultades. Estos procesos típicamente tienen plazos estrictos.",
        "item2": "Esta página no cubre esos procesos. Las páginas de Guía de Casos y Orientación de Inmigración en este sitio pueden ayudar a entender lo que generalmente implican esos procesos. Un abogado de inmigración puede asesorar si alguno aplica a una situación específica.",
        "item3": "Ayuda legal de inmigración: use immigrationadvocates.org para encontrar abogados de inmigración gratuitos o de bajo costo por ubicación."
      }
    },
    "organizations": {
      "title": "Organizaciones",
      "note": "Esta no es una lista exhaustiva. Los recursos locales varían significativamente por ciudad y país de destino. 211 y una organización local de ayuda legal son típicamente los puntos de partida más rápidos.",
      "alOtroLado": {
        "name": "Al Otro Lado",
        "description": "Servicios legales y apoyo para deportados en México y Centroamérica; reunificación familiar a través de la frontera"
      },
      "raices": {
        "name": "RAICES",
        "description": "Representación legal y servicios de reunificación familiar"
      },
      "nilc": {
        "name": "Centro Nacional de Ley de Inmigración (NILC)",
        "description": "Recursos sobre sus derechos y orientación de políticas"
      },
      "clinic": {
        "name": "CLINIC (Red Católica de Inmigración Legal)",
        "description": "Derivaciones a más de 370 proveedores de servicios legales de inmigración afiliados en todo EE.UU."
      },
      "ian": {
        "name": "Red de Defensores de Inmigración",
        "description": "Búsqueda gratuita de ayuda legal de inmigración por ubicación"
      },
      "twoEleven": {
        "name": "211",
        "description": "Asistencia financiera de emergencia local, bancos de alimentos, ayuda de vivienda. Marque 211 o envíe su código postal al 898-211"
      },
      "nlihc": {
        "name": "NLIHC (Coalición Nacional de Vivienda para Personas de Bajos Ingresos)",
        "description": "Localizador de asistencia de alquiler de emergencia por condado"
      },
      "vera": {
        "name": "Instituto Vera de Justicia",
        "description": "Investigación y recursos sobre detención de inmigrantes y deportación"
      }
    },
    "faq": {
      "title": "Preguntas Frecuentes",
      "q1": {
        "question": "¿Pueden mis hijos nacidos en EE.UU. permanecer en los EE.UU. después de que yo sea deportado?",
        "answer": "Los hijos nacidos en EE.UU. son ciudadanos estadounidenses independientemente del estatus migratorio de sus padres. Típicamente tienen derecho a permanecer en los EE.UU., asistir a la escuela y acceder a los beneficios para los que son elegibles. Los hijos también pueden elegir acompañar a un padre deportado a otro país. Conservan su ciudadanía estadounidense y pueden regresar a los EE.UU. en cualquier momento como ciudadanos estadounidenses. En situaciones donde no hay otro cuidador en los EE.UU., las agencias de servicios sociales pueden ayudar a identificar opciones."
      },
      "q2": {
        "question": "¿Hay un período de espera antes de que alguien que fue deportado pueda regresar legalmente a los EE.UU.?",
        "answer": "Las personas que son deportadas formalmente típicamente enfrentan una prohibición de regresar a los EE.UU. sin permiso del gobierno. La duración de esa prohibición varía según las circunstancias específicas de la deportación, el historial migratorio previo y otros factores. Comúnmente es de 10 años para una deportación estándar, aunque puede ser más corta o más larga. Entrar a los EE.UU. sin autorización después de la deportación típicamente conlleva consecuencias adicionales. Un abogado de inmigración puede explicar lo que aplica a una situación específica."
      },
      "q3": {
        "question": "¿Qué pasa con una cuenta bancaria o propiedad en los EE.UU. después de que alguien es deportado?",
        "answer": "La deportación por sí sola no cierra automáticamente una cuenta bancaria estadounidense ni transfiere la propiedad. Las personas en esta situación típicamente continúan teniendo acceso a sus cuentas de forma remota. Muchos bancos de EE.UU. permiten la banca en línea internacional y las transferencias internacionales. La propiedad (un carro, pertenencias, un contrato de arrendamiento) típicamente requiere que alguien en los EE.UU. la administre en nombre de la persona. Un documento de poder notarial, preparado con la ayuda de un abogado u organización de ayuda legal, se usa comúnmente para autorizar a una persona de confianza a manejar esos asuntos."
      },
      "q4": {
        "question": "¿Puede la persona deportada seguir recibiendo los beneficios del Seguro Social por los que pagó?",
        "answer": "Las personas que contribuyeron al Seguro Social mientras trabajaban en los EE.UU. pueden tener opciones para acceder a esas contribuciones dependiendo de su situación específica. La Administración del Seguro Social tiene acuerdos con algunos países que afectan cómo se manejan los beneficios. El sitio web de la SSA (ssa.gov) tiene información sobre acuerdos internacionales de beneficios, y una organización de ayuda legal puede ayudar a entender lo que aplica a un caso específico."
      },
      "q5": {
        "question": "¿Qué pasa si fui deportado a un país donde no hablo el idioma ni conozco a nadie?",
        "answer": "Esta situación es más común de lo que muchas personas esperan, particularmente para personas que llegaron a los EE.UU. cuando eran niños. Organizaciones como Al Otro Lado trabajan específicamente con residentes de EE.UU. a largo plazo que son deportados a países con los que tienen poca conexión. Los albergues para migrantes (Casas del Migrante y similares) en México y Centroamérica regularmente sirven a personas en esta situación y pueden proporcionar orientación, derivaciones de apoyo de idiomas y conexión con servicios locales. La Embajada o Consulado de EE.UU. en el país de destino también a veces puede proporcionar derivaciones a servicios de intérpretes."
      },
      "q6": {
        "question": "¿Cómo puedo obtener una copia de mi orden de deportación?",
        "answer": "Las órdenes de deportación son típicamente emitidas por un juez de inmigración o, en algunos casos, directamente por las autoridades de inmigración. Las personas que pasaron por el tribunal de inmigración típicamente recibieron documentación en ese momento. Se puede solicitar una copia a través del tribunal de inmigración o a través de un abogado. La Oficina Ejecutiva de Revisión de Inmigración (EOIR) gestiona los registros del tribunal de inmigración. Un abogado de inmigración u organización de ayuda legal puede ayudar a obtener documentación."
      },
      "q7": {
        "question": "¿Puede un cónyuge o hijo ciudadano estadounidense presentar una petición para que la persona deportada regrese legalmente?",
        "answer": "Un ciudadano estadounidense puede presentar una petición para su cónyuge o, si tiene al menos 21 años, para su padre o madre. La aprobación de una petición familiar no otorga por sí sola una visa, permiso para regresar ni una exención de inadmisibilidad. Una persona en el extranjero generalmente utiliza el trámite consular; el ajuste de estatus es un procedimiento distinto para personas elegibles dentro de EE. UU. Una deportación previa, la presencia ilegal y otras circunstancias pueden crear barreras separadas. El permiso para volver a solicitar admisión después de una deportación y cualquier exención necesaria tienen requisitos de elegibilidad distintos; ninguno es automático ni está disponible en todos los casos. El procedimiento disponible y su duración dependen del expediente individual."
      }
    }
  },
  "screener": {
    "review": {
      "sealing": "El sellado automático podría aplicarse a este caso",
      "acquittalResult": "En Nueva York, la absolución de todos los cargos es un resultado favorable según CPL 160.50. La secretaría del tribunal puede ayudarle a confirmar el resultado registrado y si el expediente está sellado.",
      "waitTitle": "Aún no se cumple el plazo para una petición bajo CPL 160.59",
      "offense": "¿Qué delito relacionado con cannabis figura en el expediente?",
      "possession": "Posesión",
      "sale": "Venta o distribución",
      "other": "Otro delito",
      "pendingCheck": "El caso sigue abierto. Revise el resultado final antes de evaluar una vía que requiera desestimación o absolución.",
      "closedCheck": "El resultado es relevante para medidas sobre registros sin condena. La orden judicial, el cargo exacto y las normas estatales determinan el trámite.",
      "unknownResult": "Esta evaluación no permite determinar si su registro reúne los requisitos.",
      "nyWait": "Según su respuesta, aún no han pasado diez años para solicitar el sellado bajo CPL 160.59. Otras vías tienen reglas distintas.",
      "nyCheck": "El transcurso de diez años por sí solo no establece la elegibilidad. Consulte los antecedentes, delitos excluidos y otros requisitos en la guía judicial.",
      "check": "Hay que verificar la vía aplicable, el plazo y el efecto de la supervisión con las normas estatales y su expediente.",
      "dispositionCheck": "Revise el delito específico y el resultado final en el expediente. Un arresto o cargo relacionado con cannabis por sí solo no establece la elegibilidad.",
      "stateSource": "Recursos judiciales de {{state}}",
      "automaticSource": "Información estatal sobre el alivio automático",
      "outcome": "¿Cómo terminó el caso?",
      "nyTiming": "Para una petición bajo CPL 160.59 en Nueva York, ¿han pasado diez años desde su última condena o su salida de prisión, lo que ocurrió después?",
      "noTiming": "El hecho que inicia el plazo depende del trámite. Esta evaluación no dispone de un plazo verificado para este registro.",
      "unknown": "No estoy seguro/a",
      "short": "Menos de diez años",
      "long": "Diez años o más",
      "dismissed": "Desestimado o sin cargos presentados",
      "acquitted": "Absolución de todos los cargos del caso",
      "pending": "Caso pendiente",
      "convicted": "Condena"
    },
    "title": "Evaluador de Elegibilidad para Eliminación de Antecedentes",
    "subtitle": "Responda cuatro preguntas para saber si sus antecedentes pueden ser elegibles para expungement, sellado o eliminación automática. Esta herramienta solo proporciona información general. No es asesoramiento legal.",
    "backToReputation": "Volver a Reputación y Registro",
    "stepIndicator": "Paso {{current}} de {{total}}",
    "back": "Atrás",
    "next": "Siguiente",
    "seeResult": "Ver Mi Resultado",
    "startOver": "Comenzar de Nuevo",
    "step1": {
      "question": "¿En qué estado se encuentra?",
      "hint": "Las reglas de elegibilidad varían mucho según el estado. Seleccione el estado donde se creó el registro.",
      "placeholder": "Seleccione un estado..."
    },
    "step2": {
      "question": "¿Qué tipo de registro desea eliminar?",
      "options": {
        "arrest": "Arresto que no resultó en condena (cargo retirado, desestimado o absuelto)",
        "misdemeanor": "Condena por delito menor",
        "felony": "Condena por delito grave",
        "marijuana": "Delito de drogas (marihuana o cannabis específicamente)"
      }
    },
    "step3": {
      "question": "¿Cuánto tiempo hace que ocurrió esto?",
      "hint": "La mayoría de los estados requieren un período de espera antes de que pueda solicitar.",
      "options": {
        "lt1": "Hace menos de 1 año",
        "1to3": "De 1 a 3 años",
        "3to7": "De 3 a 7 años",
        "gt7": "Hace más de 7 años"
      }
    },
    "step4": {
      "question": "¿Ha completado todas las partes de su sentencia?",
      "hint": "Esto incluye libertad condicional, libertad bajo fianza, multas y restitución.",
      "options": {
        "complete": "Sí, todo está completo",
        "fines": "Casi completo, pero algunas multas o cargos aún están pendientes",
        "probation": "No, todavía estoy en libertad condicional o supervisada"
      }
    },
    "results": {
      "A": {
        "title": "Puede aplicar la eliminación automática",
        "message": "Según sus respuestas, su estado puede eliminar automáticamente este registro sin que usted presente ningún trámite. Esto significa que el gobierno inicia el proceso. Consulte los enlaces a continuación para confirmar si califica y si el proceso ya ha comenzado para su registro."
      },
      "B": {
        "title": "Puede estar disponible el expungement por petición",
        "message": "Según sus respuestas, usted puede ser elegible para solicitar expungement o sellado de registros. Una petición significa que usted presenta documentos ante el tribunal. Muchas organizaciones de ayuda legal ofrecen asistencia gratuita con este proceso."
      },
      "C": {
        "title": "Es posible que necesite esperar más tiempo",
        "message": "Según sus respuestas, es posible que todavía no sea elegible. La elegibilidad generalmente depende de completar su sentencia y esperar el tiempo requerido. Lleve un registro de su fecha de elegibilidad. Cuando esté listo, las organizaciones de ayuda legal gratuitas pueden ayudar."
      },
      "D": {
        "title": "Existen vías limitadas o no existen",
        "message": "El expungement para este tipo de delito es limitado en muchos estados. Algunos estados no permiten el expungement de delitos graves violentos en absoluto. Una organización de ayuda legal puede revisar su situación específica."
      }
    },
    "resources": {
      "title": "Enlaces Útiles",
      "clearMyRecord": "Code for America: Elimina Mi Registro",
      "cleanSlate": "Iniciativa Clean Slate: Seguimiento por Estado",
      "lawHelp": "LawHelp.org: Ayuda Legal Gratuita por Estado"
    },
    "autoClearance": {
      "heading": "Eliminación automática en {{state}}",
      "legislationLabel": "Legislación:",
      "offenseTypesLabel": "Cubre:",
      "waitingPeriodLabel": "Período de espera:",
      "linkLabel": "Más información"
    },
    "stateInfo": {
      "heading": "Sobre la eliminación de antecedentes en {{state}}",
      "exclusionsLabel": "Delitos comúnmente excluidos",
      "moreExclusions": "+{{count}} más",
      "sourcesLabel": "Fuentes legales",
      "noDataNote": "Todavía no tenemos reglas detalladas específicas de {{state}} en nuestra base de datos. La orientación general anterior sigue aplicando — una organización local de ayuda legal puede confirmar los detalles de su expediente."
    },
    "disclaimer": "Este evaluador proporciona solo información general. No es asesoramiento legal. Los resultados dependen de su registro específico y la ley estatal. Contacte a una organización de ayuda legal para una revisión completa."
  },
  "pdIntakeForm": {
    "sectionIndex": "Contenido del formulario · 7 secciones",
    "badge": "Formulario Imprimible",
    "title": "Formulario de Ingreso del Defensor Público",
    "formTitle": "Formulario de Ingreso del Defensor Público",
    "intro": "Imprima este formulario y llévelo a su primera reunión con su defensor público. Ayuda a su abogado a entender su situación rápidamente. Complételo a mano. No lo comparta con nadie excepto su abogado.",
    "privacyNote": "No complete este formulario en una computadora compartida o pública. Complételo en papel después de imprimir.",
    "printButton": "Imprimir Este Formulario",
    "backToCourtLogistics": "Volver a Apoyo Logístico del Tribunal",
    "printIntro": "Complete esto a mano. Llévelo a su primera reunión con su defensor público. No lo comparta con nadie excepto su abogado.",
    "formFooter": "Este formulario no es privilegiado a menos que sea revisado con su abogado. No lo comparta con nadie excepto su defensor público.",
    "options": {
      "yes": "Sí",
      "no": "No",
      "preferNotSay": "Prefiero no decir",
      "rent": "Alquilando",
      "own": "Propietario",
      "stayingWith": "Viviendo con familiares o amigos",
      "shelter": "Refugio",
      "other": "Otro",
      "stable": "Estable",
      "atRisk": "En riesgo",
      "noHousing": "Actualmente sin vivienda",
      "completed": "Completado",
      "currentlyOn": "Actualmente en"
    },
    "sections": {
      "personal": {
        "title": "Información Personal",
        "fullName": "Nombre Legal Completo",
        "preferredName": "Nombre Preferido (si es diferente)",
        "dob": "Fecha de Nacimiento",
        "address": "Dirección Actual",
        "phone": "Número de Teléfono (mejor forma de contacto)",
        "email": "Dirección de Correo Electrónico",
        "language": "Idioma Preferido"
      },
      "support": {
        "title": "Su Sistema de Apoyo",
        "emergencyContact": "Nombre del Contacto de Emergencia",
        "emergencyPhone": "Teléfono del Contacto de Emergencia",
        "hasDependents": "¿Tiene hijos o dependientes?",
        "howManyDependents": "Si es así, ¿cuántos?",
        "employed": "¿Está empleado actualmente?",
        "employerName": "Nombre y Dirección del Empleador (opcional)",
        "employerAddress": "Ciudad/Estado del Empleador",
        "student": "¿Es estudiante?",
        "veteran": "¿Es veterano militar?"
      },
      "housing": {
        "title": "Vivienda",
        "situation": "Situación actual de vivienda",
        "stability": "¿Qué tan estable es su vivienda ahora?"
      },
      "financial": {
        "title": "Información Financiera",
        "monthlyIncome": "Ingreso Mensual Aproximado",
        "outstandingDebts": "¿Tiene deudas o multas pendientes de casos anteriores?",
        "healthInsurance": "¿Tiene seguro médico?",
        "insuranceType": "Si es así, ¿qué tipo de seguro?"
      },
      "legalHistory": {
        "title": "Historial Legal Previo (General, No el Caso Actual)",
        "note": "Esta sección pregunta sobre su historial general, no sobre los hechos de su caso actual.",
        "everArrested": "¿Alguna vez ha sido arrestado antes?",
        "everConvicted": "¿Alguna vez ha sido condenado?",
        "probationParole": "¿Alguna vez ha estado en libertad condicional o supervisada?",
        "expunged": "¿Alguna vez ha tenido un registro eliminado o sellado?"
      },
      "immigration": {
        "title": "Inmigración (Opcional, Marque si es Relevante)",
        "note": "No está obligado a responder estas preguntas. Esta información puede ser relevante para cómo se maneja su caso.",
        "usCitizen": "¿Es ciudadano estadounidense?",
        "concerns": "¿Tiene alguna preocupación de inmigración relacionada con su caso?"
      },
      "additional": {
        "title": "Información Adicional",
        "anythingElse": "¿Hay algo más que su abogado deba saber sobre su historial o situación?",
        "medications": "Liste los medicamentos que está tomando actualmente que su abogado deba conocer (para comparecencias en el tribunal, detención, etc.):"
      }
    }
  },
  "bailPrep": {
    "design": {
      "start": "Empezar con la lista",
      "choose": "Elija una carta",
      "copyManually": "Texto seleccionado. Use la opción Copiar de su dispositivo.",
      "checklist": "Lista de preparación para la audiencia de fianza"
    },
    "breadcrumb": "Preparacion para la Fianza",
    "heroTagline": "Kit de Herramientas para la Audiencia de Fianza",
    "heroTitle": "Prepare su Audiencia de Fianza",
    "heroSubtitle": "La informacion que organice en las horas antes de una audiencia de fianza puede afectar si alguien es liberado. Esta guia explica que recopilar y como presentarlo.",
    "sidebar": {
      "onThisPage": "En Esta Pagina",
      "quickLinks": "Enlaces Rapidos",
      "overview": "Por Que Importa",
      "whatJudgesConsider": "Que Pesan los Jueces",
      "documentation": "Que Recopilar",
      "templates": "Plantillas de Cartas",
      "releaseTypes": "Tipos de Libertad",
      "bailHelp": "Ayuda con la Fianza",
      "printChecklist": "Imprimir Lista",
      "first24Hours": "Guia de las Primeras 24 Horas",
      "courtLogistics": "Logistica del Tribunal",
      "friendsFamily": "Guia para Amigos y Familia"
    },
    "overview": {
      "title": "Por Que Importa",
      "body1": "Estar detenido antes del juicio tiene consecuencias reales incluso antes de cualquier veredicto. Las personas que no pueden salir de la carcel antes del juicio tienen mas probabilidades de perder su trabajo, perder su vivienda y enfrentar interrupciones en la custodia de sus hijos. Esto se llama detencion previa al juicio y afecta a decenas de miles de personas cada ano.",
      "body2": "Una audiencia de fianza a menudo ocurre dentro de las 24 a 48 horas del arresto. Los jueces consideran varios factores al decidir si liberar a alguien y bajo que condiciones. Tener informacion organizada puede marcar una diferencia en como se presentan esos factores.",
      "attorneyNote": "Un abogado o defensor publico puede hacer argumentos en la audiencia de fianza. Si hay uno disponible, debe liderarlo. Esta guia le ayuda a apoyar ese proceso con informacion organizada."
    },
    "whatJudgesConsider": {
      "title": "Que Consideran los Jueces",
      "factors": {
        "communityTies": {
          "title": "Lazos con la Comunidad",
          "body": "Cuanto tiempo ha vivido la persona en el area. Familiares, hijos y una direccion estable aqui indican que la persona tiene razones para quedarse y para regresar al tribunal."
        },
        "employment": {
          "title": "Empleo",
          "body": "Si la persona tiene trabajo, cuanto tiempo lo ha tenido y si se espera que regrese. Los tribunales suelen ver el empleo estable como una senal de estabilidad y lazos con la comunidad."
        },
        "housing": {
          "title": "Estabilidad de Vivienda",
          "body": "Una direccion estable y establecida en la comunidad. Ser propietario de una casa o tener un contrato de arrendamiento a largo plazo se valora positivamente."
        },
        "supportNetwork": {
          "title": "Red de Apoyo",
          "body": "Familiares, amigos, empleadores o miembros de la comunidad dispuestos a aparecer en la audiencia o dar fe de la persona. Su presencia en la sala del tribunal a menudo tiene peso."
        },
        "courtAppearances": {
          "title": "Comparecencias Anteriores",
          "body": "Si la persona ha faltado a fechas del tribunal en el pasado. Un historial de comparecencias limpio es uno de los factores mas importantes en la decision de un juez."
        },
        "chargesNature": {
          "title": "Naturaleza de los Cargos",
          "body": "El tipo y la gravedad de los cargos es parte de la evaluacion del juez. Esto es algo que un abogado aborda. Los factores anteriores son donde la preparacion del acusado y la familia puede ayudar mas."
        }
      }
    },
    "documentation": {
      "title": "Que Recopilar",
      "intro": "La siguiente lista cubre la informacion que los tribunales suelen revisar. Recopilar la mayor cantidad posible antes de la audiencia ayuda a un abogado a presentar el caso mas solido para la liberacion.",
      "employment": {
        "title": "Empleo",
        "items": [
          "Nombre del empleador y numero de telefono principal",
          "Nombre del supervisor y numero de contacto directo",
          "Titulo del puesto y fecha de inicio (cuanto tiempo empleado)",
          "Si el empleador puede confirmar el empleo por telefono si se le llama",
          "Una carta del empleador (vea las plantillas abajo)"
        ]
      },
      "housing": {
        "title": "Vivienda",
        "items": [
          "Direccion actual y cuanto tiempo ha vivido ahi",
          "Contrato de arrendamiento, estado de cuenta hipotecario o factura de servicios que muestre la direccion",
          "Nombre del propietario y numero de telefono",
          "Nombres de familiares que viven en la misma direccion"
        ]
      },
      "communityTies": {
        "title": "Lazos con la Comunidad",
        "items": [
          "Cuanto tiempo ha vivido la persona en esta ciudad o condado",
          "Nombres y relaciones de familiares inmediatos en el area",
          "Nombres, edades y escuelas de los hijos (si aplica)",
          "Organizaciones comunitarias, comunidad religiosa o actividades regulares en el area"
        ]
      },
      "supportNetwork": {
        "title": "Red de Apoyo",
        "items": [
          "Nombres de personas que pueden estar presentes en la audiencia de fianza (la presencia importa)",
          "Nombres de personas dispuestas a escribir una referencia de caracter",
          "Cualquier persona dispuesta a actuar como cosignatario o garante si se establece una fianza"
        ]
      }
    },
    "templates": {
      "title": "Plantillas de Cartas",
      "personalizeNote": "Estos son puntos de partida. Personalice los detalles. Una carta de alguien que conoce bien a la persona, escrita en sus propias palabras, es mas efectiva que una plantilla generica.",
      "copyButton": "Copiar",
      "copied": "Copiado",
      "printButton": "Imprimir",
      "printNote": "Este es un punto de partida. Personalice los detalles antes de presentarlo al tribunal.",
      "employer": {
        "label": "Carta de Apoyo del Empleador",
        "body": "[Fecha]\n\nPara: El Tribunal\nRe: [Nombre Completo del Empleado]\n\nEscribo para confirmar que [Nombre Completo del Empleado] ha estado empleado en [Nombre de la Empresa] desde [Fecha de Inicio] como [Titulo del Puesto]. [El/Ella/Elle] trabaja [tiempo completo / medio tiempo] y se espera que regrese.\n\n[El/Ella/Elle] ha sido un miembro confiable de nuestro equipo. Estamos preparados para continuar su empleo y apoyar su regreso al trabajo.\n\nNo dude en contactarme al numero de abajo si tiene alguna pregunta.\n\nAtentamente,\n[Su Nombre]\n[Titulo]\n[Nombre de la Empresa]\n[Numero de Telefono]\n[Correo Electronico]"
      },
      "character": {
        "label": "Carta de Referencia de Caracter",
        "body": "[Fecha]\n\nPara: El Tribunal\nRe: [Nombre Completo del Acusado]\n\nMi nombre es [Su Nombre]. He conocido a [Nombre Completo] por [numero de anos] como [relacion: vecino, companero de congregacion, amigo de la familia, etc.].\n\n[Nombre Completo] ha vivido en esta comunidad por [X anos]. [El/Ella/Elle] [describa lazos: tiene hijos en la escuela X / ha sido parte de la organizacion X / ha sido una parte estable de este vecindario].\n\nCreo que [el/ella/elle] se presentara a todas las fechas del tribunal programadas. [El/Ella/Elle] tiene familia y responsabilidades aqui que importan profundamente.\n\nSe me puede contactar al [numero de telefono] si el tribunal tiene alguna pregunta.\n\nRespetuosamente,\n[Su Nombre]\n[Direccion]\n[Numero de Telefono]"
      },
      "family": {
        "label": "Declaracion de Apoyo Familiar (para que un familiar presente)",
        "body": "[Fecha]\n\nPara: El Tribunal\nRe: [Nombre Completo del Acusado]\n\nMi nombre es [Su Nombre]. Soy el/la [relacion: conyuge, padre/madre, hermano/hermana, pareja] de [Nombre Completo].\n\n[Nombre Completo] ha vivido en esta area por [X anos] y vive con [yo / nuestra familia] en [direccion]. [El/Ella/Elle] es responsable de [describa responsabilidades familiares: cuidar a nuestros hijos / apoyar el hogar].\n\nNuestra familia se asegurara de que [el/ella/elle] este en cada fecha del tribunal. Estoy presente en el tribunal hoy y estoy disponible para responder cualquier pregunta.\n\nRespetuosamente,\n[Su Nombre]\n[Relacion con el Acusado]\n[Direccion]\n[Numero de Telefono]"
      }
    },
    "releaseTypes": {
      "title": "Tipos de Libertad",
      "types": {
        "ror": {
          "title": "Liberacion Bajo Reconocimiento Propio (ROR)",
          "body": "La persona es liberada sin pagar ningun dinero. Firma una promesa de comparecer en todas las fechas del tribunal. Los jueces otorgan ROR cuando estan satisfechos de que la persona tiene fuertes lazos con la comunidad y un historial de comparecencias."
        },
        "unsecured": {
          "title": "Fianza No Garantizada",
          "body": "No se paga dinero por adelantado. Si la persona falta a una fecha del tribunal, debe la cantidad total de la fianza. Esto funciona como una promesa firmada respaldada por una obligacion financiera."
        },
        "cash": {
          "title": "Fianza en Efectivo",
          "body": "Se deposita una cantidad especifica de dinero en el tribunal. El dinero se retiene hasta que termine el caso y se devuelve si la persona se presento a todas las audiencias."
        },
        "bond": {
          "title": "Fianza (Fianza de Garantia)",
          "body": "Un fiador autorizado paga la cantidad total de la fianza al tribunal. La persona paga al fiador una tarifa no reembolsable, generalmente el 10% del monto total de la fianza. El fiador es responsable de asegurarse de que la persona se presente."
        },
        "conditional": {
          "title": "Libertad Condicional",
          "body": "Liberado con requisitos especificos como presentaciones regulares con un oficial de servicios previos al juicio, monitoreo electronico, restricciones de viaje o evitar el contacto con personas especificas."
        }
      }
    },
    "bailHelp": {
      "title": "Ayuda con la Fianza",
      "resources": {
        "bailProject": {
          "name": "The Bail Project",
          "description": "Opera en 18 o mas ciudades. Proporciona fondos de fianza gratuitos y recordatorios de audiencias. Consulte bailproject.org para encontrar un capitulo local."
        },
        "nationalBailFund": {
          "name": "Red Nacional de Fondos de Fianza",
          "description": "Directorio de fondos de fianza locales en todo EE.UU. Busque por ubicación a través del directorio de fondos de fianza de Community Justice Exchange."
        },
        "legalAid": {
          "name": "Ayuda Legal",
          "description": "Muchas organizaciones de ayuda legal manejan audiencias de fianza para personas que no pueden pagar un abogado. Use la pagina Encontrar Ayuda Legal para encontrar organizaciones cerca de usted."
        },
        "publicDefender": {
          "name": "Defensor Publico",
          "description": "Los defensores publicos pueden hacer argumentos de fianza en la acusacion formal. Solicite uno de inmediato si no tiene un abogado."
        }
      }
    },
    "printChecklist": {
      "title": "Imprimir la Lista",
      "intro": "Use este boton para imprimir la lista de documentacion. Lleve la copia impresa a la audiencia de fianza para que no se olvide nada.",
      "button": "Imprimir Lista",
      "disclaimer": "Esta lista es información educativa general, no asesoramiento legal, y no es privilegiada. Puede estar incompleta o desactualizada; verifique los detalles importantes con su abogado y fuentes oficiales vigentes. opendefender.ai/disclaimers"
    }
  },
  "disclaimers": {
    "reader": {"contents": "En esta página · {{count}} categorías", "index": "Índice del aviso", "sources": "Fuentes de datos"},
    "hero": {
      "title": "Aviso Legal y Exenciones de Responsabilidad",
      "subtitle": "Información importante sobre el uso de OpenDefender",
      "lastUpdated": "Última actualización: agosto de 2026"
    },
    "notLegalAdvice": {
      "title": "No es Asesoramiento Legal",
      "body": "OpenDefender proporciona información general y recursos prácticos — no es asesoramiento legal y no establece una relación abogado-cliente. La mayor parte de la plataforma cubre apoyo práctico: entender lo que está ocurriendo, conocer sus derechos, encontrar recursos y manejar las disrupciones de vida que acompañan a un caso legal. Para obtener asesoramiento específico a su situación legal, consulte a un abogado calificado."
    },
    "aiDisclosure": {
      "title": "Divulgación sobre Tecnología de IA",
      "p1": "Las funciones identificadas como asistidas por IA usan Claude Sonnet 4.6 de Anthropic. Incluyen la Hoja de Ruta y chat, pulido de narrativas de mitigación, resúmenes de documentos, y generación y resumen de documentos para abogados.",
      "p2": "La Hoja de Ruta incluye un modo basado en reglas y puede usarlo si la IA no está disponible. En ese modo no se envían datos de la Hoja de Ruta a Anthropic. La mayoría de las demás funciones asistidas por IA muestran un error si Anthropic no está disponible.",
      "p3": "Las páginas estáticas de derechos, apoyo, evaluación y recursos no generan texto con IA en el momento de la solicitud. Su contenido se basa en fuentes legales públicas y datos seleccionados o a veces sintetizados, y puede estar incompleto, estimado, desactualizado, mal traducido o ser incorrecto.",
      "p4": "Los registros de casos, comentarios y consentimientos relacionados suelen caducar en la memoria del servidor después de unas seis horas o antes si se reinicia. Usamos identificadores codificados temporales en una base de datos compartida para coordinar el borrado entre servidores. No contienen detalles del caso. Algunos metadatos de consentimiento, auditoría y seguridad pueden permanecer en la memoria hasta que se reinicie el servicio. Los registros operativos y de proveedores tienen plazos de conservación distintos.",
      "p5": "El texto generado por IA no sustituye el asesoramiento de un abogado y no se adapta a todos los hechos. La IA puede omitir información, equivocarse o producir citas desactualizadas. Verifique detalles, plazos y citas importantes con un abogado y fuentes oficiales vigentes.",
      "p6_pre": "Intentamos eliminar identificadores comunes antes del procesamiento con IA. Pueden quedar nombres, números de caso y otros datos identificativos. Evite compartir información personal innecesaria. Consulte nuestra",
      "p6_post": "para obtener detalles completos sobre el manejo de datos."
    },
    "screeningTools": {
      "title": "Herramientas de Evaluación y Elegibilidad",
      "p1": "El Evaluador de Elegibilidad para Eliminación de Antecedentes procesa sus respuestas en su navegador mediante un árbol de decisiones, sin usar IA.",
      "p2": "El Verificador de consecuencias colaterales también procesa sus respuestas en su navegador sin usar IA. Señala posibles efectos en la vivienda, el empleo, la inmigración, la custodia y otros ámbitos.",
      "p3": "La Lista de Verificación de Admisión permite a abogados y defensores ingresar respuestas y crear un archivo .docx en su navegador. Los archivos descargados permanecen en el dispositivo.",
      "browserRequests": "Estas tres herramientas no envían sus respuestas a nuestros servidores. El navegador sigue haciendo las solicitudes habituales para cargar las páginas.",
      "p4": "El formulario principal y la exportación local .docx del Constructor de Memorandos funcionan en su navegador. El Pulido con IA opcional envía los campos completados mediante nuestro servidor a Claude de Anthropic. OpenDefender no guarda esa solicitud en una base permanente de memorandos, pero se aplica el procesamiento operativo estándar y Anthropic generalmente elimina los datos de la API en un plazo de 30 días, con excepciones por seguridad o requisitos legales.",
      "p5": "La Guía de Identificación de Errores en Hojas de Antecedentes y la información sobre derechos de la FCRA son únicamente informativas. Describen procesos y derechos generales. Verifique todos los procedimientos de disputa y plazos directamente con la agencia correspondiente — el FBI, el repositorio penal de su estado, o la empresa de verificación de antecedentes."
    },
    "publicApi": {
      "title": "API Pública",
      "intro": "OpenDefender ofrece una API pública gratuita y de solo lectura en /api/v1/ que permite a desarrolladores externos y organizaciones de asistencia legal incorporar nuestros datos de referencia legal — cargos, estatutos, programas de desviación y términos del glosario — en sus propias herramientas y sitios web.",
      "item1": "La API pública permite consultar datos de referencia en modo de solo lectura. Las solicitudes pueden incluir términos de búsqueda e información técnica como direcciones IP.",
      "item2": "La orientación basada en IA no está disponible a través de la API pública — requiere el uso directo del sitio",
      "item3": "Los datos devueltos por la API son información de referencia legal general — no son asesoramiento legal y no establecen una relación abogado-cliente",
      "item4": "Los terceros que incorporen nuestros datos o componentes son responsables de incluir las exenciones de responsabilidad apropiadas en sus propias aplicaciones",
      "item5": "Se aplican límites de velocidad (60 solicitudes por minuto por IP) para garantizar un acceso equitativo",
      "footer": "La misma limitación de \"solo información general\" que se aplica en este sitio se aplica igualmente a cualquier dato al que se acceda a través de la API. OpenDefender no es responsable de cómo los terceros presentan o utilizan los datos obtenidos a través de la API pública."
    },
    "attorneyTools": {
      "title": "Herramientas para Abogados",
      "intro": "Nuestras herramientas de generación de documentos producen borradores de escritos legales para uso de abogados con licencia.",
      "item1": "Todos los documentos generados son solo borradores — los abogados son los únicos responsables de revisar y verificar la exactitud antes de presentarlos",
      "item2": "No recopilamos ni almacenamos credenciales del colegio de abogados, y no verificamos la membresía en el colegio",
      "item3": "Los documentos generados dependen de plantillas específicas de cada jurisdicción y de datos legales de terceros que pueden contener errores o estar desactualizados"
    },
    "aboutProject": {
      "title": "Acerca de Este Proyecto",
      "p1": "OpenDefender es un recurso gratuito para personas que navegan el sistema de justicia penal e inmigración de EE.UU., y para las disrupciones prácticas de vida que esos sistemas crean. Proporciona información general sobre derechos, orientación temprana de defensa y recursos prácticos de apoyo que cubren vivienda, empleo, finanzas, familia, salud mental, inmigración y eliminación de antecedentes. No es un servicio legal y no proporciona asesoramiento legal.",
      "p2": "Puede compartir, adaptar y ampliar estos recursos de acuerdo con las condiciones de la sección de licencias que aparece más adelante."
    },
    "noGuarantees": {
      "title": "Sin Garantías",
      "body": "Hacemos nuestro mejor esfuerzo para proporcionar información precisa y útil, pero puede haber errores o información desactualizada. No podemos garantizar que todo aquí sea perfecto o esté al día."
    },
    "updatesAvailability": {
      "title": "Actualizaciones y Disponibilidad",
      "body": "Intentamos mantener OpenDefender funcionando bien, pero es posible que no siempre esté actualizado o disponible. Las cosas pueden cambiar sin previo aviso."
    },
    "limitationOfLiability": {
      "title": "Limitación de Responsabilidad",
      "body": "Use OpenDefender bajo su propio riesgo, y no somos responsables si algo no sale como se esperaba, ni de ningún otro problema o pérdida que pueda tener al usar este sitio."
    },
    "immigrationGuidance": {
      "title": "Orientación sobre Inmigración",
      "intro": "Nuestros recursos de inmigración — incluyendo materiales de Conozca Sus Derechos, Tarjetas Rojas e información sobre programas — son únicamente para propósitos informativos generales.",
      "item1": "La ley de inmigración cambia frecuentemente y nuestra información puede no reflejar las últimas políticas",
      "item2": "Estos materiales no son asesoramiento legal y no son un sustituto de consultar con un abogado de inmigración calificado"
    },
    "multilingualContent": {
      "title": "Traducciones y Contenido Multilingüe",
      "intro": "Proporcionamos contenido en inglés, español y chino simplificado para hacer la información y los recursos más accesibles.",
      "item1": "Las traducciones pueden no capturar el significado legal preciso de cada término — la versión en inglés es la autorizada",
      "item2": "Si necesita orientación legal en un idioma que no sea inglés, recomendamos consultar a un abogado bilingüe"
    },
    "documentSummarizer": {
      "title": "Resumidor de Documentos",
      "intro": "Nuestro Resumidor de Documentos usa IA para crear resúmenes condensados de los documentos legales que sube.",
      "item1": "Los resúmenes son generados por IA y pueden omitir detalles importantes — no son un sustituto de leer el documento completo",
      "item2": "Siempre revise el documento original con su abogado antes de tomar cualquier decisión basada en un resumen"
    },
    "courtRecords": {
      "title": "Registros Judiciales y Jurisprudencia",
      "intro": "Obtenemos registros judiciales y jurisprudencia de fuentes de terceros que incluyen CourtListener, el Archivo RECAP y PACER.",
      "item1": "Los registros de estas fuentes pueden estar incompletos, retrasados o contener errores",
      "item2": "Siempre verifique los registros judiciales directamente con la oficina del secretario del tribunal correspondiente para obtener información oficial"
    },
    "legalDataSources": {
      "title": "Fuentes de Datos Legales",
      "intro": "Las citas de estatutos, jurisprudencia y referencias de ordenanzas en esta plataforma provienen de varias fuentes autorizadas.",
      "openlaws": "Texto de estatutos en vivo en los 50 estados, D.C., Puerto Rico y ley federal.",
      "govinfo": "Estatutos penales federales (Título 18 del U.S.C.) de la Oficina de Publicaciones del Gobierno de EE.UU.",
      "courtlistener": "Jurisprudencia federal y estatal y documentos judiciales del Proyecto de Derecho Libre.",
      "locusDesc": "Texto de ordenanzas municipales y de condado utilizado para cargos de ordenanzas locales (merodeo, allanamiento, conducta desordenada y delitos similares comúnmente procesados bajo el código municipal o del condado). Cita:",
      "locusDataset": "Conjunto de datos",
      "locusLicensed": "Licenciado bajo",
      "bjs": "Estadísticas nacionales de delincuencia utilizadas para datos de resultados.",
      "legiscan": "Seguimiento de proyectos de ley para monitorear cambios en estatutos.",
      "footer": "El texto de los estatutos y ordenanzas puede estar desactualizado. Siempre verifique las citas directamente con la fuente oficial antes de utilizarlas para decisiones legales."
    },
    "thirdPartyTools": {
      "title": "Herramientas de Terceros",
      "bodyPre": "Algunas partes de la plataforma utilizan servicios de otras empresas para funcionar correctamente. Puede obtener información sobre ellas y sus políticas de privacidad en nuestra página de",
      "bodyLink": "Política de Privacidad",
      "bodyPost": "."
    },
    "openSourceLicensing": {
      "title": "Licencias de Código Abierto",
      "intro": "OpenDefender utiliza una estructura de doble licencia para maximizar tanto la reutilización del código como el acceso a la justicia:",
      "codeLicenseLabel": "Código (Licencia MIT):",
      "codeLicenseBody": "Puede usar, modificar y distribuir el código propio de OpenDefender. Incluya los avisos de derechos de autor y de permiso en todas las copias o partes sustanciales del software.",
      "contentLicenseLabel": "Contenido (Dominio Público CC0):",
      "contentLicenseBody": "Mediante CC0, dedicamos al dominio público todos los derechos sobre el contenido que no es código a los que podemos renunciar. Se mantienen los derechos y las condiciones de licencia de terceros, incluso en los materiales que citamos, traducimos o adaptamos. La licencia CC BY-NC 4.0 permite el uso no comercial de los datos de ordenanzas de LOCUS-v1 con atribución. Los créditos figuran en",
      "creditEnd": ".",
      "githubPre": "El repositorio público está disponible",
      "githubLink": "en GitHub",
      "githubPost": "."
    },
    "trademark": {
      "title": "Aviso de Marca Registrada",
      "body": "El nombre y el logotipo de OpenDefender quedan fuera de CC0. Evite usar estas marcas de forma que sugiera una afiliación o un respaldo oficial."
    },
    "noEndorsement": {
      "title": "Sin Respaldo",
      "body": "El uso o la difusión del contenido o código de OpenDefender no significa que respaldemos su proyecto, organización o posición legal. Por favor, no sugiera ni insinúe que OpenDefender apoya lo que usted está haciendo."
    },
    "acknowledgement": {
      "label": "Reconocimiento de las Divulgaciones:",
      "body": "Al utilizar este sitio, usted reconoce estas exenciones de responsabilidad y comprende la naturaleza de código abierto y los límites de la plataforma."
    }
  },
  "courtDateGuide": {
    "design": {
      "heading": "Lleve el control de",
      "accent": "su fecha de audiencia.",
      "navigation": "Secciones de la guía",
      "confirm": "Confirme los detalles",
      "reminders": "Programe recordatorios",
      "transport": "Organice el transporte",
      "day": "Revise su lista",
      "missed": "¿Ya faltó a una audiencia?",
      "week": "Una semana antes",
      "days": "Dos días antes",
      "morning": "Esa mañana"
    },
    "badge": "Guía Práctica",
    "title": "Guía de Fechas de Tribunal: Cómo Seguir y No Perder su Fecha",
    "subtitle": "Perder una fecha en el tribunal generalmente resulta en una orden de arresto. Esta guía cubre cómo confirmar su fecha, establecer recordatorios, encontrar transporte y qué hacer si ya ha perdido una fecha.",
    "backToCourtLogistics": "Volver a Apoyo Logístico del Tribunal",
    "relatedTitle": "Recursos Relacionados",
    "relatedLinks": {
      "courtLogistics": "Apoyo Logístico del Tribunal",
      "transportation": "Ayuda de Transporte",
      "intakeForm": "Formulario de Ingreso del Defensor Público"
    },
    "sections": {
      "whyMatters": {
        "title": "Por Qué Importa",
        "body": "Las investigaciones muestran que perder fechas en el tribunal es frecuentemente un problema logístico, no una elección intencional. Las barreras de transporte, los horarios de trabajo, el cuidado de niños y el simple olvido son razones comunes por las que las personas pierden el tribunal. Los recordatorios simples y repetidos pueden marcar una gran diferencia. Los tribunales generalmente no distinguen entre una fecha perdida que fue intencional y una que fue accidental.",
        "warrantNote": "Una fecha perdida en el tribunal típicamente resulta en una orden de arresto emitida. Actuar rápidamente, con su abogado, es casi siempre mejor que esperar."
      },
      "confirmWriting": {
        "title": "Confirme su Fecha del Tribunal por Escrito",
        "intro": "No confíe solo en la memoria. Confirme su fecha del tribunal por escrito a través de tantos de estos pasos como sea posible.",
        "step1": "Pida a su abogado o defensor público una copia escrita de todas las fechas programadas.",
        "step2": "Solicite una copia del calendario de casos del tribunal en la oficina del secretario del juzgado.",
        "step3": "Consulte el portal de tribunales en línea de su estado. La mayoría de los estados tienen un sistema de búsqueda de casos público. Busque el nombre de su estado más 'court case lookup' para encontrarlo.",
        "step4": "Escriba la fecha, hora, sala del tribunal y nombre del juez en papel y guárdelo en un lugar seguro.",
        "saveTitle": "Guarde Estos Detalles",
        "saveItems": {
          "caseNumber": "Su número de caso completo",
          "courtroom": "Número o ubicación de la sala",
          "judgeName": "Nombre del juez",
          "time": "Fecha y hora exacta"
        }
      },
      "reminders": {
        "title": "Configure Recordatorios Redundantes",
        "intro": "Un recordatorio no es suficiente. Use múltiples sistemas para que si uno falla, otros lo capturen.",
        "tip1": "Configure recordatorios en el calendario del teléfono para una semana antes, dos días antes y la mañana de su fecha en el tribunal.",
        "tip2": "Pida a una persona de confianza en su vida que le recuerde cuando se acerque la fecha.",
        "tip3": "Escriba la fecha en un calendario físico o papel que vea todos los días.",
        "tip4": "Si tiene un oficial de libertad condicional o supervisada, es posible que también envíen recordatorios. Pregúnteles directamente."
      },
      "thirdParty": {
        "title": "Servicios de Recordatorio de Terceros",
        "bailProject": {
          "name": "The Bail Project (bailproject.org)",
          "description": "The Bail Project opera en 18 o más ciudades y proporciona recordatorios de fechas en el tribunal y asistencia de transporte a los clientes. Consulte su sitio para capítulos locales cerca de usted."
        },
        "courtPortals": {
          "name": "Programas de Recordatorio de Tribunales Estatales",
          "description": "Muchos sistemas de tribunales estatales tienen programas de recordatorio por texto de inscripción voluntaria a través de sus portales de gestión de casos. Busque el nombre de su estado más 'court case lookup' para encontrar el portal de su estado y verificar si hay una opción de inscripción para recordatorios."
        },
        "pdOffice": {
          "name": "La Oficina de su Defensor Público",
          "description": "Pregunte en su primera reunión si la oficina envía recordatorios de citas. Muchas oficinas de defensores públicos envían recordatorios por teléfono, texto o carta."
        }
      },
      "transportation": {
        "title": "Si Necesita Transporte",
        "bailProject": "The Bail Project también proporciona viajes gratuitos al tribunal para clientes en ciudades donde operan.",
        "twoEleven": "Llame al 2-1-1 o envíe su código postal al 898-211 para encontrar programas de asistencia de transporte local.",
        "pdOffice": "Pregunte a su defensor público sobre programas de autobús al tribunal. Algunos condados proporcionan transporte gratuito al juzgado en días de audiencia."
      },
      "missed": {
        "title": "Qué Hacer si Ya Ha Perdido una Fecha",
        "warning": "Típicamente se emite una orden de arresto cuando alguien pierde una fecha en el tribunal. No lo ignore. Contacte a su abogado de inmediato.",
        "step1": "Contacte a su abogado de inmediato. No espere a ver qué sucede.",
        "step2": "En muchas situaciones, un abogado puede presentar una moción para retirar la orden y reprogramar su fecha en el tribunal.",
        "step3": "Presentarse voluntariamente con su abogado generalmente resulta en mejores resultados que ser arrestado por la orden más tarde.",
        "step4": "Reúna cualquier documento que explique por qué perdió la fecha, como un registro médico o un horario de trabajo. Su abogado puede usarlo.",
        "disclaimer": "Los resultados varían ampliamente según la jurisdicción y el juez. Esta es información general. Contacte a una organización de ayuda legal o a su abogado para orientación sobre su situación específica."
      },
      "dayOf": {
        "title": "El Día del Tribunal",
        "intro": "La preparación marca la diferencia. Aquí hay una lista de verificación para el día de su comparecencia en el tribunal.",
        "item1": "Llegue al menos 30 minutos antes. Las filas de seguridad del juzgado pueden ser lentas.",
        "item2": "Traiga su identificación con foto.",
        "item3": "Traiga cualquier documento que haya recibido sobre su caso.",
        "item4": "Vístase apropiadamente. Se recomienda ropa de negocios informal o mejor.",
        "item5": "Ponga su teléfono en silencio antes de entrar a la sala del tribunal.",
        "item6": "Informe a su abogado sobre cualquier cambio en su situación desde su última reunión."
      }
    }
  },
  "warrants": {
    "hero": {
      "title": "Órdenes Judiciales y Sus Derechos",
      "subtitle": "Lo que los oficiales necesitan para entrar a su hogar, registrar sus pertenencias o arrestarlo — y qué puede hacer usted, tengan una orden o no"
    },
    "breadcrumb": {
      "home": "Inicio",
      "knowYourRights": "Conozca Sus Derechos",
      "current": "Órdenes Judiciales y Sus Derechos"
    },
    "sidebar": {
      "onThisPage": "En esta página",
      "related": "Relacionado"
    },
    "ifNowBadge": "Si esto es ahora",
    "sections": {
      "atTheDoor": { "label": "Oficiales en Su Puerta", "shortLabel": "En Su Puerta" },
      "whatIsWarrant": { "label": "¿Qué Es una Orden Judicial?", "shortLabel": "¿Qué Es una Orden?" },
      "searchWarrants": { "label": "Órdenes de Registro", "shortLabel": "Órdenes de Registro" },
      "arrestWarrants": { "label": "Órdenes de Arresto", "shortLabel": "Órdenes de Arresto" },
      "noWarrantNeeded": { "label": "Cuándo No Se Necesita una Orden", "shortLabel": "Sin Orden Necesaria" },
      "iceWarrants": { "label": "ICE vs. Órdenes Judiciales", "shortLabel": "Órdenes de ICE" },
      "documentedConcerns": { "label": "Preocupaciones Documentadas", "shortLabel": "Preocupaciones Documentadas" },
      "whatToDo": { "label": "Qué Hacer", "shortLabel": "Qué Hacer" }
    },
    "quickLinks": {
      "iceEncounter": "Derechos ante ICE",
      "raidsToolkit": "Kit de Preparación para Redadas",
      "first24Hours": "Primeras 24 Horas Tras un Arresto",
      "rightToCounsel": "Derecho a un Abogado",
      "searchSeizure": "Derechos de Registro e Incautación"
    },
    "atTheDoor": {
      "alertBold": "No tiene que abrir la puerta.",
      "alertRest": "Hable a través de ella y pida ver cualquier orden judicial antes de que ocurra cualquier otra cosa.",
      "steps": [
        "Abrir la puerta puede considerarse como consentimiento para la entrada. Puede hablar a través de la puerta o una ventana.",
        "Pregunte: \"¿Tiene una orden judicial?\" Tiene derecho a preguntar esto.",
        "Si dicen que sí: puede verla sin abrir la puerta — por ejemplo, pidiéndoles que la deslicen por debajo. Léala antes de que ocurra cualquier otra cosa.",
        "Revise el documento: busque la firma de un juez y su dirección. Si está firmado por un oficial de inmigración en lugar de un juez, no autoriza la entrada a su hogar sin su consentimiento.",
        "Si es una orden judicial válida: los oficiales pueden entrar. Si desea invocar su derecho a permanecer en silencio, dígalo claramente — por ejemplo: \"Estoy invocando mi derecho a permanecer en silencio\". Contacte a su abogado lo antes posible. Resistirse físicamente a la entrada, incluso si es ilegal, crea exposición penal adicional.",
        "Si no hay orden judicial: no tiene que dejarlos entrar. Si desea dejar clara su postura, puede decir con calma a través de la puerta: \"No consiento la entrada\".",
        "Después del encuentro: anote los nombres de los oficiales, números de placa, lo que se dijo y qué documentos vio."
      ],
      "seeFullGuidePrefix": "Consulte la",
      "seeFullGuideLink": "guía completa de Qué Hacer",
      "seeFullGuideSuffix": "más abajo para otras situaciones, incluyendo paradas en la calle y órdenes de arresto."
    },
    "whatIsWarrant": {
      "intro1": "Una orden judicial es un documento legal firmado por un juez que da a los oficiales permiso para hacer una cosa específica: registrar un lugar específico o arrestar a una persona específica. Sin una orden judicial, los oficiales generalmente no pueden entrar a su hogar ni detenerlo, a menos que usted dé permiso o aplique una excepción legal.",
      "intro2": "No todos los documentos que porta un oficial son iguales. Un documento firmado por un supervisor de una agencia de inmigración es muy diferente de uno firmado por un juez federal. La diferencia importa, y se explica en detalle en la sección de ICE más abajo.",
      "table": {
        "headerType": "Tipo",
        "headerWhoSigns": "Quién la firma",
        "headerWhatItAllows": "Qué permite",
        "searchWarrant": { "type": "Orden de registro", "whoSigns": "Juez o magistrado", "whatItAllows": "Entrar y registrar un lugar específico en busca de objetos específicos" },
        "arrestWarrant": { "type": "Orden de arresto", "whoSigns": "Juez o magistrado", "whatItAllows": "Arrestar a una persona específica nombrada" },
        "iceAdmin": {
          "type": "Orden administrativa de ICE",
          "whoSigns": "Oficial de ICE (no un tribunal)",
          "whatItAllowsPre": "Arresto administrativo. No",
          "whatItAllowsBold": "autoriza",
          "whatItAllowsPost": "la entrada a un hogar sin consentimiento"
        },
        "iceJudicial": { "type": "Orden judicial de ICE", "whoSigns": "Juez o magistrado federal", "whatItAllows": "Entrada a un hogar para hacer cumplir las leyes de inmigración" }
      }
    },
    "searchWarrants": {
      "requirementsTitle": "Lo que debe incluir una orden de registro válida",
      "requirements": [
        "Una firma de un juez o magistrado, no de un supervisor o jefe de agencia",
        "La dirección específica que se va a registrar, no solo un área o edificio general",
        "Una descripción de lo que buscan los oficiales, no un permiso en blanco para registrar todo",
        "Una fecha vigente; las órdenes judiciales pueden impugnarse si son antiguas o han caducado"
      ],
      "canDoTitle": "Lo que los oficiales pueden hacer con una",
      "canDo": [
        "Entrar al lugar nombrado",
        "Registrar las áreas descritas en la orden",
        "Incautar los objetos listados en la orden",
        "También incautar contrabando visible a simple vista mientras están legalmente presentes"
      ],
      "cannotDoTitle": "Lo que no pueden hacer",
      "cannotDo": [
        "Registrar habitaciones o áreas no nombradas en la orden",
        "Buscar objetos no descritos en la orden",
        "Usar la orden de una dirección para registrar una dirección diferente",
        "Ampliar el registro más allá de lo que especifica la orden"
      ],
      "checkingBold": "Verificar una orden judicial en la puerta:",
      "checkingRest": "Tiene derecho a leer cualquier orden judicial antes de que ocurra cualquier otra cosa. Puede pedir a los oficiales que la deslicen por debajo de la puerta. Busque: la firma de un juez, su dirección específica y una descripción de lo que están buscando. No está obligado a ayudar a los oficiales a registrar, e interferir físicamente con un registro conlleva consecuencias legales."
    },
    "arrestWarrants": {
      "p1Pre": "Una orden de arresto da a los oficiales el derecho legal de arrestar a la persona nombrada. No",
      "p1Bold": "les",
      "p1Post": "da el derecho de registrar su hogar.",
      "p2": "Si los oficiales dicen tener una orden de arresto para otra persona y quieren entrar, no tiene que dejarlos entrar a menos que también tengan una orden de registro para su dirección específica.",
      "p3": "Si la orden de arresto lo nombra a usted: será detenido. No se resista físicamente. Una vez arrestado, su derecho a permanecer en silencio y su derecho a un abogado siguen aplicando desde ese momento en adelante. Diga claramente que está invocando ambos.",
      "relatedBold": "Relacionado:",
      "relatedPre": "Para entender qué sucede después de un arresto, consulte la",
      "relatedLink1": "guía de las Primeras 24 Horas",
      "relatedMid": "y la",
      "relatedLink2": "guía de Derecho a un Abogado"
    },
    "noWarrantNeeded": {
      "intro": "Los tribunales han aprobado ciertas situaciones en las que los oficiales pueden actuar sin una orden judicial. Estas excepciones son reales y legales, pero tienen límites, y a veces los oficiales las invocan de forma más amplia de lo que los tribunales han aprobado.",
      "outro": "Conocer estas excepciones importa: si los oficiales invocan una, puede declarar claramente que no consiente. Puede que no logre detener el registro en ese momento, pero su objeción registrada le da a su abogado algo con qué trabajar."
    },
    "exceptions": {
      "limitLabel": "El límite:",
      "tapNext": "Toque para ver la siguiente excepción →",
      "items": [
        {
          "title": "Su consentimiento",
          "description": "Usted dio permiso a los oficiales para registrar o entrar. Esta es la forma más común en que los oficiales evitan el requisito de orden judicial.",
          "limit": "Tiene derecho a negarse. Decir 'no consiento' es legal y no puede usarse en su contra. El consentimiento obtenido mediante presión o engaño puede impugnarse en el tribunal."
        },
        {
          "title": "Emergencia (circunstancias exigentes)",
          "description": "Los oficiales enfrentan una emergencia real: alguien está en peligro, un sospechoso está huyendo, o se está a punto de destruir evidencia.",
          "limit": "La emergencia debe ser genuina y urgente, no inventada después del hecho. Los tribunales examinan cuidadosamente si existió una emergencia real."
        },
        {
          "title": "A simple vista",
          "description": "Los oficiales ya están legalmente presentes y pueden ver contrabando sin buscarlo.",
          "limit": "Los oficiales deben estar ya presentes legalmente. No pueden entrar sin autorización para obtener una vista 'a simple vista' de algo."
        },
        {
          "title": "Registro durante un arresto legal",
          "description": "Cuando los oficiales realizan un arresto válido, pueden registrar a la persona y el área inmediatamente a su alrededor en busca de armas o evidencia.",
          "limit": "Esto no se extiende a toda la casa o vehículo. Cubre a la persona y lo que está a su alcance inmediato."
        },
        {
          "title": "Registro de vehículos",
          "description": "Los autos tienen menos protección de privacidad que los hogares bajo la ley. Los oficiales con causa probable pueden registrar un vehículo sin una orden judicial.",
          "limit": "Aun así necesitan una razón real. Una sospecha no es suficiente. El registro debe relacionarse con esa razón."
        },
        {
          "title": "Parada investigativa breve (parada Terry)",
          "description": "Los oficiales con sospecha razonable pueden detenerlo brevemente y hacerle preguntas, y pueden palparlo por encima de la ropa en busca de armas.",
          "limit": "El palpado es solo para armas, no un registro completo. La 'sospecha razonable' debe basarse en hechos específicos, no en una sensación general."
        }
      ]
    },
    "iceWarrants": {
      "intro": "Esta distinción es fundamental para cualquier persona que pueda tener contacto con la aplicación de las leyes de inmigración.",
      "criticalBold": "Una orden administrativa de ICE no es una orden judicial.",
      "criticalRest": "No da a los oficiales el derecho legal de entrar a su hogar sin su consentimiento.",
      "adminCard": {
        "badge": "Orden Administrativa",
        "title": "Formulario I-200 o I-205",
        "point1": "Firmada por un oficial de ICE, no por un tribunal",
        "point2": "No autoriza la entrada a un hogar sin consentimiento",
        "point3": "Este es el documento que ICE porta con más frecuencia",
        "howToIdentifyLabel": "Cómo identificarla:",
        "howToIdentifyText": "En la parte superior dice \"U.S. Department of Homeland Security\" y está firmada por un \"Deportation Officer\" o \"Immigration Enforcement Agent\", no por un juez."
      },
      "judicialCard": {
        "badge": "Orden Judicial",
        "title": "Emitida por un Tribunal Federal",
        "point1": "Firmada por un juez o magistrado de un Tribunal de Distrito de EE. UU.",
        "point2": "Sí autoriza la entrada a un hogar",
        "point3": "Mucho más rara en la aplicación de las leyes de inmigración",
        "howToIdentifyLabel": "Cómo identificarla:",
        "howToIdentifyText": "El documento estará en membrete de un tribunal federal y firmado por un juez, haciendo referencia a un tribunal federal específico (por ejemplo, \"United States District Court for the __ District\")."
      },
      "rightsApply": {
        "title": "Sus derechos aplican sin importar su estatus migratorio",
        "p1": "La Cuarta Enmienda protege a todas las personas en los Estados Unidos de registros e incautaciones ilegales, no solo a los ciudadanos. Su derecho a rechazar la entrada sin orden judicial a su hogar aplica ya sea que sea ciudadano, residente permanente, una persona indocumentada o un visitante.",
        "p2": "También tiene derecho a permanecer en silencio. No está obligado a responder preguntas sobre su estatus migratorio, su país de origen, o cómo entró al país."
      },
      "resourcesPre": "Para guiones de encuentros con ICE, guías de escenarios y tarjetas rojas imprimibles, consulte la página de",
      "resourcesLink1": "Conozca Sus Derechos ante Inmigración",
      "resourcesMid": "y el",
      "resourcesLink2": "Kit de Preparación para Redadas"
    },
    "documentedConcerns": {
      "intro": "Tribunales, organizaciones legales y organismos de supervisión gubernamental han documentado situaciones en las que las prácticas de aplicación de la ley no siguieron los requisitos estándar de orden judicial. Esta sección describe lo que se ha encontrado — no para sugerir que todo oficial actúa así, sino para que usted sepa qué observar y cómo responder si le sucede a usted.",
      "items": [
        {
          "title": "Órdenes administrativas usadas para entrar a hogares",
          "body": "Múltiples tribunales federales han dictaminado que una orden administrativa de ICE (Formulario I-200 o I-205) no satisface el requisito de la Cuarta Enmienda de una orden judicial para entrar a un hogar. La ACLU y el National Immigration Law Center han documentado casos en los que oficiales entraron a hogares presentando solo documentos administrativos, sin consentimiento y sin una orden judicial emitida por un tribunal."
        },
        {
          "title": "Consentimiento obtenido bajo presión",
          "body": "Los tribunales han reconocido que el consentimiento puede no ser verdaderamente voluntario cuando se obtiene bajo coerción, miedo, o cuando los residentes no comprenden que tienen derecho a negarse. El Vera Institute of Justice y la ACLU han documentado patrones de oficiales que obtienen \"consentimiento\" de personas que no sabían que podían decir que no, incluyendo situaciones en las que los oficiales ya estaban posicionados en todas las salidas de un hogar o edificio antes de preguntar."
        },
        {
          "title": "Requisitos de tocar y anunciarse",
          "body": "Incluso cuando los oficiales tienen una orden judicial válida, generalmente están obligados a tocar, anunciar su presencia y dar a los ocupantes un breve momento para responder antes de forzar la entrada (18 U.S.C. § 3109 para oficiales federales; las leyes estatales equivalentes varían). Informes de organizaciones legales y demandas han documentado casos, tanto en la aplicación penal como de inmigración, en los que este requisito no se siguió."
        },
        {
          "title": "La zona fronteriza de 100 millas",
          "body": "La Oficina de Aduanas y Protección Fronteriza de EE. UU. (CBP) tiene una autoridad legal más amplia dentro de las 100 millas de cualquier frontera o costa de EE. UU. — un área que incluye la mayoría de las ciudades más grandes del país, incluyendo Nueva York, Los Ángeles, Chicago, Houston y Miami. Dentro de esta zona, la CBP puede detener a personas en puntos de control fijos y preguntarles sobre su ciudadanía sin los mismos requisitos de orden judicial que aplican en otros lugares. La ACLU ha publicado documentación extensa de paradas y registros que, según reportan los residentes, fueron más allá de lo que permite la ley."
        },
        {
          "title": "Remoción acelerada",
          "body": "La ley federal de inmigración permite la remoción acelerada (deportación sin una audiencia judicial) para personas que no pueden demostrar que han estado presentes continuamente en los Estados Unidos durante al menos dos años. Este proceso opera fuera del marco normal de orden judicial. El alcance de quién está sujeto a la remoción acelerada ha cambiado con el tiempo debido a cambios de política. Consulte a un abogado de inmigración para entender las reglas actuales."
        }
      ],
      "violatedBold": "Si cree que se violaron sus derechos:",
      "violatedRest": "Documente todo: quién estaba presente, qué se dijo, qué documentos se mostraron. Informe a su abogado lo antes posible. Una entrada al hogar sin orden judicial o sin consentimiento puede ser motivo para suprimir evidencia o presentar otros desafíos legales. La ACLU y el NILC también tienen recursos para personas que deseen reportar violaciones de derechos."
    },
    "divider": {
      "nowWhat": "Ahora, qué puede hacer usted"
    },
    "whatToDo": {
      "intro": "A continuación se describe cómo funcionan estos derechos en la práctica y qué puede hacer legalmente en cada situación.",
      "atHome": {
        "title": "Si los oficiales vienen a su hogar",
        "steps": [
          "Abrir la puerta puede considerarse como consentimiento para la entrada. Hable a través de la puerta o una ventana.",
          "Pregunte: \"¿Tiene una orden judicial?\"",
          "Puede ver la orden judicial sin abrir la puerta — por ejemplo, pidiéndoles que la deslicen por debajo. Busque la firma de un juez y su dirección.",
          "Si es una orden judicial válida: pueden entrar. Mantenga la calma. Si desea invocar su derecho a permanecer en silencio, dígalo claramente y llame a su abogado lo antes posible.",
          "Si no hay orden judicial, o los oficiales solo tienen un formulario administrativo de ICE: no tiene que dejarlos entrar. Puede decir: \"No consiento la entrada\".",
          "Resistirse físicamente a la entrada, incluso cuando la entrada es ilegal, crea exposición penal adicional. Impugne la entrada ilegal en el tribunal después. Su no consentimiento declarado forma parte del registro.",
          "Anote todo tan pronto como sea seguro hacerlo: nombres, números de placa, lo que se dijo y qué documentos vio."
        ]
      },
      "onStreet": {
        "title": "Si lo detienen en la calle",
        "steps": [
          "Pregunte: \"¿Soy libre de irme?\" Si la respuesta es sí, puede retirarse.",
          "Si no: está siendo detenido. Mantenga la calma. Correr puede resultar en cargos adicionales.",
          "Si desea invocar su derecho a permanecer en silencio, dígalo claramente: \"Estoy invocando mi derecho a permanecer en silencio\".",
          "Los oficiales pueden palparlo por encima de la ropa en busca de armas durante una parada legal. Esto no es un registro completo. Puede decir: 'No consiento un registro'. Su objeción forma parte del registro aunque los oficiales continúen.",
          "No está obligado a responder preguntas sobre a dónde va, dónde ha estado, o su estatus migratorio."
        ]
      },
      "arrestWarrant": {
        "title": "Si los oficiales tienen una orden de arresto para usted",
        "steps": [
          "Resistirse físicamente al arresto crea exposición penal adicional y peligro físico.",
          "Si desea invocar sus derechos, dígalo claramente: \"Estoy invocando mi derecho a permanecer en silencio y mi derecho a un abogado\".",
          "No está obligado a responder preguntas más allá de su nombre. Si desea invocar esta protección, puede decir: 'No responderé preguntas sin un abogado presente'.",
          "Contacte a su abogado tan pronto como se le permita hacer una llamada telefónica."
        ]
      },
      "alwaysBold": "Siempre, en toda situación:",
      "alwaysRest": "Anote lo que sucedió tan pronto como sea seguro hacerlo: nombres de los oficiales, números de placa, lo que dijeron, qué documentos mostraron, y cualquier testigo. Su memoria se desvanecerá. Un relato escrito es algo que su abogado puede usar."
    },
    "relatedGuides": {
      "title": "Guías Relacionadas",
      "searchSeizure": "Derechos de Registro e Incautación",
      "rightToCounsel": "Derecho a un Abogado",
      "knowYourRights": "Conozca Sus Derechos",
      "iceEncounter": "Derechos ante ICE",
      "raidsToolkit": "Kit de Preparación para Redadas",
      "first24": "Sus Primeras 24 Horas"
    },
    "disclaimer": "Esta página proporciona información legal general, no asesoría legal. La ley sobre órdenes judiciales depende en gran medida de los hechos y varía según la jurisdicción. Si cree que se violaron sus derechos, consulte a un abogado con licencia en defensa penal o inmigración sobre su situación específica."
  },
  "letterGenerator": {
    "hero": {
      "badge": "Generador de cartas"
    },
    "privacyNotice": {
      "bold": "Nada de lo que escriba aquí se guarda.",
      "rest": "Sus respuestas se usan una sola vez para generar una carta y luego se descartan. Nunca almacenamos su nombre, los detalles de su caso ni el contenido de su carta."
    },
    "select": {
      "title": "¿Qué tipo de carta necesita?",
      "templatesPre": "¿Busca una plantilla ya hecha? Hay cartas plantilla que puede copiar disponibles en las páginas de",
      "templatesHousingLink": "vivienda",
      "templatesMid": "y",
      "templatesEmploymentLink": "empleo",
      "templatesPost": "."
    },
    "back": "Atrás",
    "optionalTag": "(opcional)",
    "selectPlaceholder": "Seleccione una opción...",
    "generateButton": "Generar mi carta",
    "writingLetter": "Escribiendo su carta...",
    "genericError": "Ocurrió un error al generar su carta. Por favor, inténtelo de nuevo.",
    "captchaRequiredError": "Por favor, complete la verificación a continuación antes de generar su carta.",
    "disclosureAlert": "Esta carta divulga intencionalmente un antecedente penal a un empleador. Úsela solo si ha decidido que desea compartir esta información.",
    "generalNoteBold": "Nota:",
    "generalNoteRest": "Estas cartas usan un lenguaje general y profesional y no divulgan detalles específicos del caso a menos que usted decida agregarlos.",
    "employerHandbookBold": "Revise primero el manual del empleado.",
    "employerHandbookRest": "Algunos empleadores requieren aviso previo o documentación específica para tomar tiempo libre; revise la política de su empresa antes de enviar esta carta.",
    "result": {
      "title": "Su carta preliminar",
      "writeAnother": "Escribir otra",
      "subjectLabel": "Asunto:",
      "copyButton": "Copiar carta",
      "copiedButton": "Copiado",
      "printButton": "Imprimir",
      "printTitle": "Carta",
      "printNote": "Reemplace cualquier texto entre [corchetes] con sus propios datos antes de enviarla. Esta carta se generó como un borrador de uso general y no constituye asesoría legal.",
      "beforeYouSend": "Antes de enviarla",
      "disclaimer": "Esta carta es un borrador de uso general, no asesoría legal. Revísela cuidadosamente y edite cualquier parte que no corresponda a su situación antes de enviarla."
    },
    "privacyFooter": {
      "bold": "La privacidad es lo primero.",
      "rest": "Esta herramienta no almacena sus respuestas ni las cartas generadas."
    },
    "types": {
      "employerCourtDates": {
        "title": "Solicitar tiempo libre para asistir a la corte",
        "description": "Pida a su empleador tiempo libre para asistir a citas judiciales, sin dar demasiados detalles.",
        "fields": {
          "frequency": {
            "label": "¿Con qué frecuencia necesitará tiempo libre?",
            "options": [
              "Solo una fecha",
              "Algunas fechas en los próximos meses",
              "De forma regular y continua",
              "Todavía no estoy seguro/a"
            ]
          },
          "whoseCase": {
            "label": "¿De quién es este asunto legal?",
            "options": [
              "Mi propio caso",
              "El caso de un familiar"
            ]
          },
          "documentation": {
            "label": "¿Puede proporcionar documentación de la corte si su empleador la solicita?",
            "options": [
              "Sí, tengo una notificación o citación judicial",
              "Puedo solicitar una",
              "No, prefiero no compartir documentación"
            ]
          },
          "additionalContext": {
            "label": "¿Algo más que le gustaría que la carta abordara?",
            "placeholder": "Opcional: por ejemplo, una forma preferida de recuperar las horas perdidas"
          }
        }
      },
      "employerExplainAbsence": {
        "title": "Explicar una ausencia a su empleador",
        "description": "Explique una ausencia reciente o próxima relacionada con un asunto legal, de forma breve y profesional.",
        "fields": {
          "duration": {
            "label": "¿Cuánto tiempo estuvo (o estará) ausente?",
            "options": [
              "Menos de un día",
              "Uno o dos días",
              "Varios días",
              "Más de una semana"
            ]
          },
          "reasonToShare": {
            "label": "¿Qué le gustaría decirle a su empleador sobre el motivo?",
            "options": [
              "Un asunto legal o judicial",
              "Una emergencia familiar relacionada con un asunto legal",
              "Un asunto personal que prefiero mantener general",
              "Dejaré la carta en términos generales"
            ]
          },
          "currentStatus": {
            "label": "¿Cuál es el estado actual del asunto?",
            "options": [
              "Resuelto",
              "En curso",
              "Próximo",
              "Prefiero no especificar"
            ]
          },
          "additionalContext": {
            "label": "¿Algo más que le gustaría que la carta abordara?",
            "placeholder": "Opcional: por ejemplo, cuándo espera regresar"
          }
        }
      },
      "employerRecordDisclosure": {
        "title": "Divulgar un antecedente a un empleador",
        "description": "Comparta de manera proactiva y profesional un antecedente penal con un empleador potencial o actual.",
        "fields": {
          "typeOfRole": {
            "label": "¿Para qué tipo de puesto está solicitando o en cuál trabaja actualmente?",
            "placeholder": "por ejemplo, auxiliar de almacén, asistente de oficina"
          },
          "timeSinceOffense": {
            "label": "¿Hace cuánto tiempo ocurrió esto?",
            "options": [
              "Hace menos de un año",
              "Hace uno a tres años",
              "Hace tres a diez años",
              "Hace más de diez años"
            ]
          },
          "generalCategory": {
            "label": "¿Qué categoría general lo describe mejor?",
            "options": [
              "Un delito no violento",
              "Una infracción de tránsito",
              "Un delito relacionado con drogas",
              "Un delito contra la propiedad",
              "Prefiero describirlo solo en términos generales"
            ]
          },
          "stepsSinceThen": {
            "label": "¿Qué medidas ha tomado desde entonces?",
            "options": [
              "Completé la libertad condicional o supervisión",
              "Completé un programa de tratamiento o educación",
              "Mantuve un empleo estable",
              "Ninguna de estas aplica"
            ]
          }
        }
      },
      "landlordPaymentPlan": {
        "title": "Solicitar un plan de pago de alquiler",
        "description": "Pida a su arrendador un aplazamiento o arreglo de pago, con un plan concreto para ponerse al día.",
        "fields": {
          "howFarBehind": {
            "label": "¿Cuánto atraso tiene en el alquiler?",
            "options": [
              "Menos de un mes",
              "Un mes",
              "Dos meses",
              "Más de dos meses"
            ]
          },
          "reason": {
            "label": "¿Cuál es el motivo principal del déficit?",
            "options": [
              "Una pérdida de empleo o reducción de horas reciente",
              "Un gasto médico o familiar inesperado",
              "Un asunto legal que afecta sus ingresos",
              "Prefiero mantener esto general"
            ]
          },
          "partialPayment": {
            "label": "¿Puede hacer un pago parcial ahora?",
            "options": [
              "Sí, puedo pagar algo ahora",
              "Ahora no, pero pronto",
              "No, en este momento no"
            ]
          },
          "catchUpPlan": {
            "label": "¿Cuál es su plan para ponerse al día?",
            "placeholder": "por ejemplo, pagar $100 adicionales al mes a partir del próximo mes"
          }
        }
      },
      "landlordSituationNotice": {
        "title": "Notificar a su arrendador un cambio de circunstancias",
        "description": "Informe de manera proactiva a su arrendador sobre un cambio en su situación para mantener una buena relación.",
        "fields": {
          "whatToCommunicate": {
            "label": "¿Qué le gustaría comunicarle a su arrendador?",
            "options": [
              "Un cambio temporal en los ingresos",
              "Un cambio en quién vive en la unidad",
              "Una ausencia próxima de la unidad",
              "Un asunto legal que puede afectar su horario"
            ]
          },
          "currentStatus": {
            "label": "¿Cuál es el estado actual?",
            "options": [
              "Resuelto",
              "En curso",
              "Prefiero no especificar"
            ]
          },
          "whatYouAreAsking": {
            "label": "¿Hay algo específico que esté solicitando?",
            "options": [
              "Solo mantenerlo informado, sin solicitud",
              "Una breve consideración o flexibilidad",
              "Un punto de contacto en caso de que no pueda localizarme"
            ]
          },
          "additionalContext": {
            "label": "¿Algo más que le gustaría que la carta abordara?",
            "placeholder": "Opcional"
          }
        }
      },
      "utilityHardship": {
        "title": "Solicitar asistencia por dificultades económicas para servicios públicos",
        "description": "Contacte a una compañía de servicios públicos para solicitar un plan de pago, aplazamiento o programa de asistencia para evitar la desconexión.",
        "fields": {
          "utilityType": {
            "label": "¿Para qué servicio es esto?",
            "options": [
              "Electricidad",
              "Gas",
              "Agua",
              "Internet o teléfono",
              "Más de un servicio"
            ]
          },
          "currentSituation": {
            "label": "¿Cuál es su situación actual?",
            "options": [
              "Enfrenta una desconexión próxima",
              "Ya fue desconectado",
              "Trata de adelantarse a un déficit",
              "No está seguro/a, solo explorando opciones"
            ]
          },
          "reason": {
            "label": "¿Cuál es el motivo principal de la dificultad económica?",
            "options": [
              "Una pérdida de empleo o reducción de horas reciente",
              "Un gasto médico o familiar inesperado",
              "Un asunto legal que afecta sus ingresos",
              "Prefiero mantener esto general"
            ]
          },
          "whatIAmRequesting": {
            "label": "¿Qué está solicitando?",
            "options": [
              "Un plan de pago",
              "Una breve prórroga",
              "Inscripción en un programa de asistencia",
              "No estoy seguro/a; por favor sugiera opciones"
            ]
          }
        }
      }
    }
  }
  }
};
