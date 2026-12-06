export type GenderKey = 'der' | 'die' | 'das';

export interface GoldenReadingRule {
  id: string;
  combination: string;
  soundEs: string;
  note?: string;
  examples: {
    de: string;
    phonetic: string;
  }[];
}

export interface SpecialSoundRule {
  id: string;
  symbol: string;
  title: string;
  description: string;
  examples: {
    de: string;
    phonetic?: string;
  }[];
}

export interface CognateNoun {
  article: GenderKey;
  noun: string;
}

export interface CognateSuffixRule {
  esEnding: string;
  deEnding: string;
  gender?: GenderKey;
  note: string;
  examples: string[];
}

export interface ConsonantShiftRule {
  shift: string;
  pairs: {
    en: string;
    de: string;
    article?: GenderKey;
  }[];
}

export const GOLDEN_READING_RULES: GoldenReadingRule[] = [
  {
    id: 'ei-ai',
    combination: 'ei / ai',
    soundEs: '«ai»',
    examples: [
      { de: 'mein', phonetic: 'main' },
      { de: 'nein', phonetic: 'nain' },
      { de: 'eins', phonetic: 'ains' },
      { de: 'drei', phonetic: 'drai' },
    ],
  },
  {
    id: 'ie',
    combination: 'ie',
    soundEs: '«i» larga',
    note: '¡No confundir con ei!',
    examples: [
      { de: 'wie', phonetic: 'vi' },
      { de: 'die', phonetic: 'di' },
      { de: 'viel', phonetic: 'fil' },
      { de: 'sieben', phonetic: 'zíben' },
    ],
  },
  {
    id: 'eu-aeu',
    combination: 'eu / äu',
    soundEs: '«oi»',
    examples: [
      { de: 'Euro', phonetic: 'oiro' },
      { de: 'Deutsch', phonetic: 'doich' },
      { de: 'Häuser', phonetic: 'hoisa' },
    ],
  },
  {
    id: 'v',
    combination: 'v',
    soundEs: '«f»',
    note: 'En palabras alemanas',
    examples: [
      { de: 'vier', phonetic: 'fia' },
      { de: 'Vater', phonetic: 'fáta' },
      { de: 'viel', phonetic: 'fil' },
    ],
  },
  {
    id: 'w',
    combination: 'w',
    soundEs: '«v» suave labiodental',
    examples: [
      { de: 'was', phonetic: 'vas' },
      { de: 'wo', phonetic: 'vo' },
      { de: 'Wasser', phonetic: 'vása' },
    ],
  },
  {
    id: 'z-tz',
    combination: 'z / tz',
    soundEs: '«ts» (como en pizza)',
    examples: [
      { de: 'zwei', phonetic: 'tsvai' },
      { de: 'Zeit', phonetic: 'tsait' },
      { de: 'Katze', phonetic: 'kátse' },
    ],
  },
  {
    id: 'sch',
    combination: 'sch',
    soundEs: '«sh» (mandar callar)',
    examples: [
      { de: 'Schule', phonetic: 'shúle' },
      { de: 'schön', phonetic: 'shön' },
      { de: 'Tisch', phonetic: 'tish' },
    ],
  },
  {
    id: 'sp-st',
    combination: 'sp / st (al inicio)',
    soundEs: '«shp / sht»',
    examples: [
      { de: 'sprechen', phonetic: 'shpréjen' },
      { de: 'Straße', phonetic: 'shtráse' },
      { de: 'Stadt', phonetic: 'shtat' },
    ],
  },
];

export const SPECIAL_SOUNDS: SpecialSoundRule[] = [
  {
    id: 'ae',
    symbol: 'Ä / ä',
    title: 'Umlaut A',
    description: 'Como una «e» abierta.',
    examples: [
      { de: 'Mädchen', phonetic: 'médjen' },
      { de: 'Käse' },
      { de: 'spät' },
    ],
  },
  {
    id: 'oe',
    symbol: 'Ö / ö',
    title: 'Umlaut O',
    description: 'Boca en forma de «o» pronunciando una «e».',
    examples: [
      { de: 'schön', phonetic: 'shön' },
      { de: 'zwölf', phonetic: 'tsvölf' },
    ],
  },
  {
    id: 'ue',
    symbol: 'Ü / ü',
    title: 'Umlaut U',
    description: 'Boca en forma de «u» (beso) pronunciando una «i».',
    examples: [
      { de: 'Tür', phonetic: 'tür' },
      { de: 'fünf', phonetic: 'fünf' },
      { de: 'München' },
    ],
  },
  {
    id: 'eszett',
    symbol: 'ß',
    title: 'Eszett / Scharfes S',
    description: '«s» sorda fuerte tras vocales largas o diptongos. Nunca va al inicio de palabra.',
    examples: [
      { de: 'Straße', phonetic: 'shtráse' },
      { de: 'heißen', phonetic: 'haisen' },
    ],
  },
  {
    id: 'ch-ich',
    symbol: 'ch (Ich-Laut)',
    title: 'Sonido suave',
    description: 'Tras e, i, ä, ö, ü, ei, eu o consonante.',
    examples: [{ de: 'ich' }, { de: 'nicht' }, { de: 'Milch' }, { de: 'Bücher' }],
  },
  {
    id: 'ch-ach',
    symbol: 'ch (Ach-Laut)',
    title: 'Sonido gutural',
    description: 'Gutural como «j» fuerte española, tras a, o, u, au.',
    examples: [{ de: 'machen' }, { de: 'Buch' }, { de: 'Nacht' }, { de: 'auch' }],
  },
  {
    id: 'j',
    symbol: 'j',
    title: 'Jota alemana',
    description: 'Como «y» suave en español.',
    examples: [{ de: 'ja' }, { de: 'Jahr' }, { de: 'jung' }],
  },
  {
    id: 'h',
    symbol: 'h',
    title: 'H aspirada vs. muda',
    description: 'Aspirada suave al inicio; muda después de vocal para alargarla.',
    examples: [{ de: 'Haus' }, { de: 'Hund' }, { de: 'Wohnung' }, { de: 'gehen' }, { de: 'Uhr' }],
  },
  {
    id: 's',
    symbol: 's (inicial)',
    title: 'S sonora vibrante (/z/)',
    description: 'Al inicio de sílaba antes de vocal suena como un zumbido suave.',
    examples: [{ de: 'Sonne' }, { de: 'sieben' }, { de: 'lesen' }],
  },
];

export const IDENTICAL_COGNATES: CognateNoun[] = [
  { article: 'das', noun: 'Hotel' },
  { article: 'das', noun: 'Restaurant' },
  { article: 'der', noun: 'Kaffee' },
  { article: 'der', noun: 'Tee' },
  { article: 'das', noun: 'Taxi' },
  { article: 'der', noun: 'Bus' },
  { article: 'das', noun: 'Telefon' },
  { article: 'der', noun: 'Computer' },
  { article: 'das', noun: 'Internet' },
  { article: 'die', noun: 'Musik' },
  { article: 'der', noun: 'Film' },
  { article: 'das', noun: 'Foto' },
  { article: 'die', noun: 'Familie' },
  { article: 'die', noun: 'Universität' },
  { article: 'das', noun: 'Problem' },
  { article: 'die', noun: 'Idee' },
  { article: 'die', noun: 'Information' },
  { article: 'das', noun: 'System' },
  { article: 'die', noun: 'Energie' },
  { article: 'die', noun: 'Natur' },
];

export const COGNATE_SUFFIX_RULES: CognateSuffixRule[] = [
  {
    esEnding: '-ción',
    deEnding: '-tion',
    gender: 'die',
    note: 'Siempre femenino (die)',
    examples: ['die Information', 'die Nation', 'die Situation', 'die Tradition'],
  },
  {
    esEnding: '-dad / -tad',
    deEnding: '-tät',
    gender: 'die',
    note: 'Siempre femenino (die)',
    examples: ['die Universität', 'die Qualität', 'die Aktivität'],
  },
  {
    esEnding: '-ismo',
    deEnding: '-ismus',
    gender: 'der',
    note: 'Siempre masculino (der)',
    examples: ['der Tourismus', 'der Optimismus'],
  },
  {
    esEnding: '-ista',
    deEnding: '-ist',
    gender: 'der',
    note: 'Masculino (der)',
    examples: ['der Tourist', 'der Journalist'],
  },
  {
    esEnding: 'Verbos -ar / -ir (origen latino)',
    deEnding: '-ieren',
    note: 'Verbos regulares transparentes',
    examples: ['studieren', 'telefonieren', 'organisieren', 'reparieren', 'funktionieren', 'diskutieren'],
  },
];

export const CONSONANT_SHIFTS: ConsonantShiftRule[] = [
  {
    shift: 't → z / ss / ß',
    pairs: [
      { en: 'water', de: 'Wasser', article: 'das' },
      { en: 'street', de: 'Straße', article: 'die' },
      { en: 'eat', de: 'essen' },
      { en: 'ten', de: 'zehn' },
    ],
  },
  {
    shift: 'p → pf / f',
    pairs: [
      { en: 'apple', de: 'Apfel', article: 'der' },
      { en: 'sleep', de: 'schlafen' },
      { en: 'ship', de: 'Schiff', article: 'das' },
    ],
  },
  {
    shift: 'd → t',
    pairs: [
      { en: 'day', de: 'Tag', article: 'der' },
      { en: 'door', de: 'Tür', article: 'die' },
      { en: 'drink', de: 'trinken' },
      { en: 'good', de: 'gut' },
    ],
  },
  {
    shift: 'th → d',
    pairs: [
      { en: 'this', de: 'dies' },
      { en: 'that', de: 'das' },
      { en: 'thank', de: 'danken' },
      { en: 'brother', de: 'Bruder', article: 'der' },
    ],
  },
];
