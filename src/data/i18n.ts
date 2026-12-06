export type UILang = 'es' | 'de';

export interface UIStrings {
  nav: {
    start: string;
    mcer: string;
    grammar: string;
    lessons: string;
    exercises: string;
    tutor: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitleBeforeBrand: string;
    subtitleAfterBrand: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metrics: {
      levelsLabel: string;
      levelsValue: string;
      vocabLabel: string;
      vocabValue: string;
      planLabel: string;
      planValue: string;
      skillsLabel: string;
      skillsValue: string;
    };
  };
  sections: {
    mcerEyebrow: string;
    mcerTitle: string;
    mcerDesc: string;
    phoneticsEyebrow: string;
    phoneticsTitle: string;
    phoneticsDesc: string;
    lessonsEyebrow: string;
    lessonsTitle: string;
    lessonsDesc: string;
    grammarEyebrow: string;
    grammarTitle: string;
    grammarDesc: string;
    exercisesEyebrow: string;
    exercisesTitle: string;
    exercisesDesc: string;
  };
  common: {
    listen: string;
    check: string;
    reset: string;
    showSolution: string;
    hideSolution: string;
    completed: string;
    progress: string;
  };
}

export const UI_COPY: Record<UILang, UIStrings> = {
  es: {
    nav: {
      start: 'Empezar',
      mcer: 'Marco MCER',
      grammar: 'Gramática',
      lessons: 'Lecciones',
      exercises: 'Ejercicios',
      tutor: 'Tutor IA',
    },
    hero: {
      titleLine1: 'Domina',
      titleLine2: 'El Alemán',
      subtitleBeforeBrand: 'De cero absoluto A0 hasta dominio C2 con metodología científica y el estándar europeo MCER. ',
      subtitleAfterBrand: ' es tu plataforma interactiva de alemán moderno.',
      ctaPrimary: 'Comenzar A0',
      ctaSecondary: 'Explorar MCER',
      metrics: {
        levelsLabel: 'Niveles MCER',
        levelsValue: 'A0 – C2',
        vocabLabel: 'Vocabulario A1',
        vocabValue: '650 – 800',
        planLabel: 'Plan de Acción',
        planValue: '90 Días',
        skillsLabel: 'Destrezas Clave',
        skillsValue: '4 Áreas',
      },
    },
    sections: {
      mcerEyebrow: 'Estándar Oficial Europeo · MCER / GER',
      mcerTitle: 'Mapa de Niveles A0 – C2 y las 4 Destrezas',
      mcerDesc:
        'Progresión estructurada avalada por Goethe-Institut, telc, ÖSD y TestDaF, combinada con técnicas científicas de adquisición real.',
      phoneticsEyebrow: 'Módulo 0 · Desbloqueo Fonético A0',
      phoneticsTitle: 'Lee y Pronuncia Alemán desde el Día 1',
      phoneticsDesc:
        'Domina las 8 reglas de oro de lectura, los Umlaute (ä, ö, ü), la Eszett (ß) y desbloquea ~300 cognados inmediatos.',
      lessonsEyebrow: 'Módulo 1 · Comunicación Inmediata A0',
      lessonsTitle: 'Frases de Supervivencia y Diálogos Reales',
      lessonsDesc:
        'Habla desde la semana 1 usando bloques prefabricados (Chunking) con pronunciación figurada y audio nativo del navegador.',
      grammarEyebrow: 'Módulo 2 · Laboratorio de Gramática Visual',
      grammarTitle: 'Géneros por Color, Regla V2 y Casos A1',
      grammarDesc:
        'Visualiza el ADN del alemán con código cromático obligatorio (der azul, die rojo, das verde), constructor V2 y pinza verbal Satzklammer.',
      exercisesEyebrow: 'Módulo 4 · Práctica Autocorregible',
      exercisesTitle: '7 Ejercicios Didácticos con Solucionario',
      exercisesDesc:
        'Valida cada respuesta al instante, recibe retroalimentación pedagógica y guarda tu avance automáticamente en este navegador.',
    },
    common: {
      listen: 'Escuchar en alemán',
      check: 'Comprobar',
      reset: 'Reiniciar',
      showSolution: 'Ver solución',
      hideSolution: 'Ocultar solución',
      completed: 'Completado',
      progress: 'Progreso',
    },
  },
  de: {
    nav: {
      start: 'Starten',
      mcer: 'GER-Rahmen',
      grammar: 'Grammatik',
      lessons: 'Lektionen',
      exercises: 'Übungen',
      tutor: 'KI-Tutor',
    },
    hero: {
      titleLine1: 'Meistere',
      titleLine2: 'Deutsch',
      subtitleBeforeBrand: 'Von A0 bis C2 nach dem offiziellen Europäischen Referenzrahmen (GER) und moderner Methodik. ',
      subtitleAfterBrand: ' ist dein interaktives Deutsch-Labor.',
      ctaPrimary: 'A0 Starten',
      ctaSecondary: 'GER Entdecken',
      metrics: {
        levelsLabel: 'GER-Niveaus',
        levelsValue: 'A0 – C2',
        vocabLabel: 'Wortschatz A1',
        vocabValue: '650 – 800',
        planLabel: 'Aktionsplan',
        planValue: '90 Tage',
        skillsLabel: 'Fertigkeiten',
        skillsValue: '4 Bereiche',
      },
    },
    sections: {
      mcerEyebrow: 'Offizieller Europäischer Standard · GER / MCER',
      mcerTitle: 'Sprachniveaus A0 – C2 & Die 4 Fertigkeiten',
      mcerDesc:
        'Strukturierte Progression nach Goethe-Institut, telc, ÖSD und TestDaF mit wissenschaftlicher Lernmethodik (explicaciones en español claro).',
      phoneticsEyebrow: 'Modul 0 · Phonetik & Aussprache A0',
      phoneticsTitle: 'Lesen und Aussprechen ab Tag 1',
      phoneticsDesc:
        'Die 8 goldenen Leseregeln, Umlaute (ä, ö, ü), Eszett (ß) und ~300 sofort verständliche Kognaten.',
      lessonsEyebrow: 'Modul 1 · Erste Kommunikation A0',
      lessonsTitle: 'Überlebenssätze & Echte Dialoge',
      lessonsDesc:
        'Sprich ab Woche 1 mit fertigen Sprachbausteinen (Chunking), Lautschrift-Hilfe und direkter Sprachausgabe.',
      grammarEyebrow: 'Modul 2 · Visuelles Grammatik-Labor',
      grammarTitle: 'Artikel-Farbcode, V2-Regel & Kasus A1',
      grammarDesc:
        'Lerne Nomen mit festem Farbcode (der blau, die rot, das grün), interaktivem Satzbau (V2) und Satzklammer.',
      exercisesEyebrow: 'Modul 4 · Interaktive Übungen',
      exercisesTitle: '7 Selbstkorrigierende Übungen (mit Lösungen)',
      exercisesDesc:
        'Sofortiges Feedback, didaktische Erklärungen und automatische Fortschrittsspeicherung via localStorage.',
    },
    common: {
      listen: 'Auf Deutsch anhören',
      check: 'Prüfen',
      reset: 'Zurücksetzen',
      showSolution: 'Lösung zeigen',
      hideSolution: 'Lösung verbergen',
      completed: 'Abgeschlossen',
      progress: 'Fortschritt',
    },
  },
};
