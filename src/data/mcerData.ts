export interface McerLevel {
  id: 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  block: string;
  blockDe: string;
  officialName: string;
  spanishLabel: string;
  competence: string;
  vocabEstimate: string;
  topics: string[];
  accentColor: string;
}

export interface CommunicativeSkill {
  id: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';
  titleDe: string;
  shortDe: string;
  titleEs: string;
  summary: string;
  subtypes: {
    term: string;
    detail: string;
  }[];
}

export interface MethodologyPrinciple {
  number: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface RoadmapPhase {
  phase: string;
  days: string;
  levelSpan: string;
  focus: string[];
}

export interface ResourceCategory {
  title: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const CERTIFYING_INSTITUTIONS = [
  { name: 'Goethe-Institut', note: 'Certificación oficial internacional (Start Deutsch 1 – GDS)' },
  { name: 'telc', note: 'The European Language Certificates' },
  { name: 'ÖSD', note: 'Österreichisches Sprachdiplom Deutsch' },
  { name: 'TestDaF', note: 'Acceso universitario y nivel académico' },
];

export const MCER_LEVELS: McerLevel[] = [
  {
    id: 'A0',
    block: 'Etapa Previa linguaVela',
    blockDe: 'Vorstufe · Phonetik & Überleben',
    officialName: 'Cero Absoluto',
    spanishLabel: 'Desbloqueo Fonético',
    competence:
      'Etapa previa enfocada en desbloqueo fonético (8 reglas de oro de lectura, Umlaute y ß), aprovechamiento de ~300 cognados inmediatos y 15 frases de supervivencia antes de entrar a A1.1.',
    vocabEstimate: '~300 cognados + 15 chunks',
    topics: [
      'Las 8 reglas de oro de lectura',
      'Umlaute (ä, ö, ü) y Eszett (ß)',
      'Hack de cognados transparentes',
      '15 frases de supervivencia (Día 1)',
      'Diálogos básicos: Im Café y Sich vorstellen',
    ],
    accentColor: '#E52D27',
  },
  {
    id: 'A1',
    block: 'I. Uso Básico',
    blockDe: 'Elementare Sprachverwendung',
    officialName: 'Anfänger',
    spanishLabel: 'Principiante',
    competence:
      'Expresiones cotidianas muy frecuentes y frases sencillas para necesidades inmediatas. Presentarse, pedir/dar información personal básica y relacionarse si el interlocutor habla despacio.',
    vocabEstimate: '650 – 800 palabras',
    topics: [
      'Saludos (Begrüßung)',
      'Números, precios y horas (Zahlen, Preise, Uhrzeit)',
      'Familia y amigos',
      'Comida y bebida',
      'Vivienda y muebles',
      'Rutina diaria',
      'Clima y estaciones',
      'Ropa y colores',
      'Cuerpo y salud',
      'Viajes y transporte',
    ],
    accentColor: '#3B82F6',
  },
  {
    id: 'A2',
    block: 'I. Uso Básico',
    blockDe: 'Elementare Sprachverwendung',
    officialName: 'Grundlegende Kenntnisse',
    spanishLabel: 'Conocimientos básicos',
    competence:
      'Frases de áreas relevantes (familia, compras, lugares, ocupaciones). Tareas simples y cotidianas con intercambios directos sobre cuestiones habituales.',
    vocabEstimate: '1,300 – 1,500 palabras',
    topics: [
      'Educación y escuela',
      'Profesiones y búsqueda de empleo',
      'Medios y tecnología básica',
      'Bancos y correos',
      'Deportes y pasatiempos',
      'Fiestas y tradiciones',
      'Sentimientos y carácter',
    ],
    accentColor: '#2563EB',
  },
  {
    id: 'B1',
    block: 'II. Uso Independiente',
    blockDe: 'Selbstständige Sprachverwendung',
    officialName: 'Fortgeschrittene Sprachverwendung',
    spanishLabel: 'Intermedio',
    competence:
      'Puntos principales de textos claros en lengua estándar (trabajo, estudio, ocio). Desenvolverse en viajes, producir textos coherentes, describir experiencias, deseos y justificar opiniones.',
    vocabEstimate: '2,400 – 2,800 palabras',
    topics: [
      'Salud, nutrición y estilo de vida',
      'Medio ambiente y ecología',
      'Mercado laboral y currículum',
      'Consumo y publicidad',
      'Historia reciente y sociedad',
      'Relaciones interpersonales y conflictos',
    ],
    accentColor: '#10B981',
  },
  {
    id: 'B2',
    block: 'II. Uso Independiente',
    blockDe: 'Selbstständige Sprachverwendung',
    officialName: 'Selbstständige Sprachverwendung',
    spanishLabel: 'Intermedio alto',
    competence:
      'Ideas principales de textos complejos (concretos, abstractos o técnicos). Fluidez y naturalidad con nativos; defender puntos de vista indicando pros y contras.',
    vocabEstimate: '4,000 – 5,000 palabras',
    topics: [
      'Ciencia e investigación',
      'Digitalización e IA',
      'Globalización y economía',
      'Política y democracia',
      'Arte, cine y literatura',
      'Psicología y comportamiento',
    ],
    accentColor: '#7C3AED',
  },
  {
    id: 'C1',
    block: 'III. Uso Competente',
    blockDe: 'Kompetente Sprachverwendung',
    officialName: 'Fachkundige Sprachkenntnisse',
    spanishLabel: 'Avanzado',
    competence:
      'Amplia variedad de textos extensos y exigentes reconociendo sentidos implícitos. Expresión fluida y espontánea para fines sociales, académicos y profesionales.',
    vocabEstimate: '8,000+ palabras',
    topics: [
      'Lenguaje académico (Wissenschaftssprache)',
      'Derecho y legislación',
      'Filosofía y ética',
      'Retórica y estilística avanzada',
    ],
    accentColor: '#F59E0B',
  },
  {
    id: 'C2',
    block: 'III. Uso Competente',
    blockDe: 'Kompetente Sprachverwendung',
    officialName: 'Annähernd muttersprachliche Kenntnisse',
    spanishLabel: 'Maestría',
    competence:
      'Comprensión total de lo que oye o lee. Reconstruye información de diversas fuentes, resume argumentos y se expresa con precisión diferenciando matices sutiles.',
    vocabEstimate: '15,000+ palabras',
    topics: [
      'Lenguaje académico (Wissenschaftssprache)',
      'Derecho y legislación',
      'Filosofía y ética',
      'Retórica, estilística e idiomática compleja',
    ],
    accentColor: '#EF4444',
  },
];

export const COMMUNICATIVE_SKILLS: CommunicativeSkill[] = [
  {
    id: 'hoeren',
    titleDe: 'Hörverstehen / Hören',
    shortDe: 'Hören',
    titleEs: 'Comprensión auditiva',
    summary: 'Entrenamiento progresivo del oído alemán desde la idea general hasta detalles exactos en audio real.',
    subtypes: [
      {
        term: 'Globalverstehen',
        detail: 'Comprensión global de la idea principal del audio o conversación.',
      },
      {
        term: 'Selektives Verstehen',
        detail: 'Búsqueda de datos específicos (anuncios de tren, contestadores, noticias).',
      },
      {
        term: 'Detailverstehen',
        detail: 'Comprensión detallada de conversaciones, entrevistas y debates.',
      },
    ],
  },
  {
    id: 'lesen',
    titleDe: 'Leseverstehen / Lesen',
    shortDe: 'Lesen',
    titleEs: 'Comprensión lectora',
    summary: 'Lectura estratégica de textos cotidianos, académicos y correspondencia formal e informal.',
    subtypes: [
      {
        term: 'Überfliegendes Lesen (Skimming)',
        detail: 'Lectura rápida para captar la estructura y el tema central.',
      },
      {
        term: 'Suchendes Lesen (Scanning)',
        detail: 'Búsqueda dirigida de datos concretos como horarios, precios o nombres.',
      },
      {
        term: 'Tipología textual',
        detail: 'Textos informativos, correspondencia formal e informal, artículos y ensayos.',
      },
    ],
  },
  {
    id: 'schreiben',
    titleDe: 'Schriftlicher Ausdruck / Schreiben',
    shortDe: 'Schreiben',
    titleEs: 'Expresión escrita',
    summary: 'Producción escrita clara y estructurada desde formularios básicos A1 hasta ensayos argumentativos.',
    subtypes: [
      {
        term: 'Nivel inicial (A1–A2)',
        detail: 'Rellenar formularios (Formulare ausfüllen), notas, mensajes cortos y correos personales.',
      },
      {
        term: 'Correspondencia formal (B1–B2)',
        detail: 'Correos y cartas formales (E-Mails / Briefe) y cartas de reclamación (Beschwerdebriefe).',
      },
      {
        term: 'Argumentación avanzada (B2–C2)',
        detail: 'Comentarios de opinión y ensayos argumentativos (Erörterungen).',
      },
    ],
  },
  {
    id: 'sprechen',
    titleDe: 'Mündlicher Ausdruck / Sprechen',
    shortDe: 'Sprechen',
    titleEs: 'Expresión oral',
    summary: 'Interacción fluida en situaciones reales y presentaciones monológicas estructuradas.',
    subtypes: [
      {
        term: 'Dialogisches Sprechen (Interacción)',
        detail: 'Presentaciones, planificación conjunta (Gemeinsam etwas planen), negociaciones y debates.',
      },
      {
        term: 'Monologisches Sprechen (Exposición)',
        detail: 'Descripción de imágenes (Bildbeschreibung) y presentaciones (Präsentation / Vortrag).',
      },
    ],
  },
];

export const METHODOLOGY_PRINCIPLES: MethodologyPrinciple[] = [
  {
    number: '01',
    title: 'Cero memorización aislada al inicio (A0)',
    description:
      'Durante las primeras 2 semanas se prioriza la comprensión inmediata, los cognados (~300 palabras transparentes) y victorias rápidas de comunicación.',
  },
  {
    number: '02',
    title: 'Codificación Visual por Colores (Palacio de la Memoria)',
    description:
      'Nunca se presenta un sustantivo sin su artículo definido, y siempre se asocia a un código cromático fijo: der = Azul (hielo/agua/cielo), die = Rojo (fuego/lava), das = Verde (naturaleza/césped).',
  },
  {
    number: '03',
    title: 'Chunking (Bloques Léxicos Prefabricados)',
    description:
      'Enseñar frases completas ya declinadas (Ich habe Hunger, Ich möchte gern..., Es tut mir leid) para hablar con naturalidad desde la semana 1.',
  },
  {
    number: '04',
    title: 'Input Comprensible (i+1 de Krashen)',
    description:
      'El material debe permitir entender entre el 85% y el 95% del mensaje para deducir el resto por contexto (lectura + audio simultáneo).',
  },
  {
    number: '05',
    title: 'Shadowing (10 min/día)',
    description:
      'Escuchar audios cortos (30–60 s) y repetir en voz alta con medio segundo de retraso imitando la melodía y los cortes de voz.',
  },
  {
    number: '06',
    title: 'Repetición Espaciada (SRS / FSRS) y Sentence Mining',
    description:
      'En tarjetas de repaso (Anki con algoritmo FSRS), evitar palabras sueltas y usar frases completas con audio nativo y color del género (límite sano: 10–15 tarjetas nuevas/día).',
  },
];

export const DAILY_ROUTINE = [
  { time: '10 min', task: 'SRS (Anki FSRS)', detail: 'Frases completas con audio y color de género' },
  { time: '15 min', task: 'Input Comprensible', detail: 'Nicos Weg A1 / historias graduadas (85–95%)' },
  { time: '10 min', task: 'Shadowing', detail: 'Repetición en voz alta imitando entonación' },
  { time: '10 min', task: 'Producción Activa', detail: 'Práctica interactiva guiada con Tutor IA' },
];

export const ROADMAP_90_DAYS: RoadmapPhase[] = [
  {
    phase: 'Mes 1',
    days: 'Días 1 – 30',
    levelSpan: 'A0 → A1.1',
    focus: [
      'Fonética y 8 reglas de lectura, cognados y 15 frases de supervivencia',
      'Verbos sein/haben, números, horas y Posición 2 del verbo (V2)',
      'W-Fragen, comida/compras con código de colores, Akkusativ básico',
      'Rutina diaria y verbos separables',
    ],
  },
  {
    phase: 'Mes 2',
    days: 'Días 31 – 60',
    levelSpan: 'A1.1 → A1.2',
    focus: [
      'Transporte y direcciones en ciudad',
      'Verbos modales (können, müssen, wollen, dürfen, sollen) con pinza verbal (Satzklammer)',
      'Posesivos, salud, clima y tiempo libre',
    ],
  },
  {
    phase: 'Mes 3',
    days: 'Días 61 – 90',
    levelSpan: 'Consolidación Goethe A1',
    focus: [
      'Pasado cotidiano (Perfekt + Präteritum de sein/haben) e imperativo',
      'Redacción de correos cortos (30–40 palabras)',
      'Inmersión con Easy German y simulacro oficial Start Deutsch 1',
    ],
  },
];

export const ECOSYSTEM_RESOURCES: ResourceCategory[] = [
  {
    title: 'Cursos gratuitos',
    items: [
      { name: 'DW Learn German – Nicos Weg', detail: 'Curso audiovisual estructurado A1–B1' },
      { name: 'Goethe-Institut', detail: 'goethe.de/en/spr/ueb.html + app German Vocabulary Trainer' },
    ],
  },
  {
    title: 'Inmersión',
    items: [
      { name: 'Language Reactor', detail: 'Subtítulos duales en YouTube/Netflix y exportación a Anki' },
      { name: 'Easy German', detail: 'YouTube y Podcast con alemán real de la calle' },
    ],
  },
  {
    title: 'Diccionarios y consulta',
    items: [
      { name: 'LEO / Dict.cc', detail: 'Diccionarios con pronunciación en audio' },
      { name: 'Duden / DWDS / Verbformen.de', detail: 'Declinaciones, géneros y conjugaciones exactas' },
      { name: 'DeepL & YouGlish German', detail: 'Traducción con matices naturales y pronunciación en contexto' },
    ],
  },
];
