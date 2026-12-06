import type { GenderKey } from './phoneticsData';

export interface ColorNounCard {
  id: string;
  article: GenderKey;
  indefinite: 'ein' | 'eine';
  noun: string;
  es: string;
  category: 'personas' | 'comida';
}

export interface GenderQuickRule {
  endings: string;
  gender: GenderKey;
  accuracy: string;
  example: string;
}

export interface ConjugationRow {
  pronoun: string;
  pronounEs: string;
  sein: string;
  haben: string;
  lernen: string;
}

export interface VowelChangeVerb {
  shift: string;
  examples: string[];
}

export interface CaseComparisonRow {
  genderLabel: string;
  genderKey?: GenderKey;
  nominativ: string;
  akkusativ: string;
  changed: boolean;
}

export interface SentenceBlueprint {
  id: string;
  mode: 'v2' | 'question' | 'satzklammer';
  tag: string;
  label: string;
  pos1: string;
  pos2: string;
  middle: string;
  end: string;
  fullDe: string;
  es: string;
  explanation: string;
}

export const COLOR_NOUN_CARDS: ColorNounCard[] = [
  // Personas, Tiempo y Naturaleza
  { id: 'mann', article: 'der', indefinite: 'ein', noun: 'Mann', es: 'hombre', category: 'personas' },
  { id: 'freund', article: 'der', indefinite: 'ein', noun: 'Freund', es: 'amigo', category: 'personas' },
  { id: 'tag', article: 'der', indefinite: 'ein', noun: 'Tag', es: 'día', category: 'personas' },
  { id: 'morgen', article: 'der', indefinite: 'ein', noun: 'Morgen', es: 'mañana', category: 'personas' },
  { id: 'abend', article: 'der', indefinite: 'ein', noun: 'Abend', es: 'tarde / noche', category: 'personas' },
  { id: 'monat', article: 'der', indefinite: 'ein', noun: 'Monat', es: 'mes', category: 'personas' },
  { id: 'sommer', article: 'der', indefinite: 'ein', noun: 'Sommer', es: 'verano', category: 'personas' },
  { id: 'winter', article: 'der', indefinite: 'ein', noun: 'Winter', es: 'invierno', category: 'personas' },
  { id: 'regen', article: 'der', indefinite: 'ein', noun: 'Regen', es: 'lluvia', category: 'personas' },
  { id: 'frau', article: 'die', indefinite: 'eine', noun: 'Frau', es: 'mujer / señora', category: 'personas' },
  { id: 'freundin', article: 'die', indefinite: 'eine', noun: 'Freundin', es: 'amiga', category: 'personas' },
  { id: 'familie', article: 'die', indefinite: 'eine', noun: 'Familie', es: 'familia', category: 'personas' },
  { id: 'zeit', article: 'die', indefinite: 'eine', noun: 'Zeit', es: 'tiempo', category: 'personas' },
  { id: 'stunde', article: 'die', indefinite: 'eine', noun: 'Stunde', es: 'hora', category: 'personas' },
  { id: 'woche', article: 'die', indefinite: 'eine', noun: 'Woche', es: 'semana', category: 'personas' },
  { id: 'nacht', article: 'die', indefinite: 'eine', noun: 'Nacht', es: 'noche', category: 'personas' },
  { id: 'sonne', article: 'die', indefinite: 'eine', noun: 'Sonne', es: 'sol', category: 'personas' },
  { id: 'kind', article: 'das', indefinite: 'ein', noun: 'Kind', es: 'niño / niña', category: 'personas' },
  { id: 'maedchen', article: 'das', indefinite: 'ein', noun: 'Mädchen', es: 'chica / niña', category: 'personas' },
  { id: 'jahr', article: 'das', indefinite: 'ein', noun: 'Jahr', es: 'año', category: 'personas' },
  { id: 'wochenende', article: 'das', indefinite: 'ein', noun: 'Wochenende', es: 'fin de semana', category: 'personas' },
  { id: 'wetter', article: 'das', indefinite: 'ein', noun: 'Wetter', es: 'clima', category: 'personas' },

  // Comida, Trabajo y Tecnología
  { id: 'kaffee', article: 'der', indefinite: 'ein', noun: 'Kaffee', es: 'café', category: 'comida' },
  { id: 'tee', article: 'der', indefinite: 'ein', noun: 'Tee', es: 'té', category: 'comida' },
  { id: 'kaese', article: 'der', indefinite: 'ein', noun: 'Käse', es: 'queso', category: 'comida' },
  { id: 'apfel', article: 'der', indefinite: 'ein', noun: 'Apfel', es: 'manzana', category: 'comida' },
  { id: 'hunger', article: 'der', indefinite: 'ein', noun: 'Hunger', es: 'hambre', category: 'comida' },
  { id: 'durst', article: 'der', indefinite: 'ein', noun: 'Durst', es: 'sed', category: 'comida' },
  { id: 'beruf', article: 'der', indefinite: 'ein', noun: 'Beruf', es: 'profesión', category: 'comida' },
  { id: 'computer', article: 'der', indefinite: 'ein', noun: 'Computer', es: 'computadora', category: 'comida' },
  { id: 'milch', article: 'die', indefinite: 'eine', noun: 'Milch', es: 'leche', category: 'comida' },
  { id: 'butter', article: 'die', indefinite: 'eine', noun: 'Butter', es: 'mantequilla', category: 'comida' },
  { id: 'suppe', article: 'die', indefinite: 'eine', noun: 'Suppe', es: 'sopa', category: 'comida' },
  { id: 'rechnung', article: 'die', indefinite: 'eine', noun: 'Rechnung', es: 'cuenta / factura', category: 'comida' },
  { id: 'arbeit', article: 'die', indefinite: 'eine', noun: 'Arbeit', es: 'trabajo', category: 'comida' },
  { id: 'schule', article: 'die', indefinite: 'eine', noun: 'Schule', es: 'escuela', category: 'comida' },
  { id: 'sprache', article: 'die', indefinite: 'eine', noun: 'Sprache', es: 'idioma', category: 'comida' },
  { id: 'wasser', article: 'das', indefinite: 'ein', noun: 'Wasser', es: 'agua', category: 'comida' },
  { id: 'brot', article: 'das', indefinite: 'ein', noun: 'Brot', es: 'pan', category: 'comida' },
  { id: 'broetchen', article: 'das', indefinite: 'ein', noun: 'Brötchen', es: 'panecillo', category: 'comida' },
  { id: 'bier', article: 'das', indefinite: 'ein', noun: 'Bier', es: 'cerveza', category: 'comida' },
  { id: 'essen', article: 'das', indefinite: 'ein', noun: 'Essen', es: 'comida', category: 'comida' },
  { id: 'geld', article: 'das', indefinite: 'ein', noun: 'Geld', es: 'dinero', category: 'comida' },
  { id: 'handy', article: 'das', indefinite: 'ein', noun: 'Handy', es: 'teléfono móvil', category: 'comida' },
  { id: 'buch', article: 'das', indefinite: 'ein', noun: 'Buch', es: 'libro', category: 'comida' },
  { id: 'wort', article: 'das', indefinite: 'ein', noun: 'Wort', es: 'palabra', category: 'comida' },
];

export const GENDER_QUICK_RULES: GenderQuickRule[] = [
  {
    endings: '-ung, -heit, -keit, -schaft, -tion, -tät, -ik, -ei',
    gender: 'die',
    accuracy: 'Casi siempre',
    example: 'die Information, die Universität, die Rechnung',
  },
  {
    endings: '-chen, -lein (diminutivos)',
    gender: 'das',
    accuracy: '100% neutro',
    example: 'das Mädchen, das Brötchen',
  },
  {
    endings: '-er (personas/aparatos), días, meses, estaciones',
    gender: 'der',
    accuracy: 'Casi siempre',
    example: 'der Computer, der Sommer, der Monat',
  },
  {
    endings: '-e (objetos cotidianos)',
    gender: 'die',
    accuracy: '~85% femenino',
    example: 'die Lampe, die Tasche, die Straße',
  },
];

export const CONJUGATION_TABLE: ConjugationRow[] = [
  { pronoun: 'ich', pronounEs: 'yo', sein: 'bin', haben: 'habe', lernen: 'lerne' },
  { pronoun: 'du', pronounEs: 'tú', sein: 'bist', haben: 'hast', lernen: 'lernst' },
  { pronoun: 'er / sie / es', pronounEs: 'él / ella / ello', sein: 'ist', haben: 'hat', lernen: 'lernt' },
  { pronoun: 'wir', pronounEs: 'nosotros', sein: 'sind', haben: 'haben', lernen: 'lernen' },
  { pronoun: 'ihr', pronounEs: 'vosotros / ustedes', sein: 'seid', haben: 'habt', lernen: 'lernt' },
  { pronoun: 'sie / Sie', pronounEs: 'ellos / usted(es)', sein: 'sind', haben: 'haben', lernen: 'lernen' },
];

export const VOWEL_CHANGE_VERBS: VowelChangeVerb[] = [
  { shift: 'e → i', examples: ['sprechen (du sprichst, er spricht)', 'essen (du isst)', 'helfen (du hilfst)'] },
  { shift: 'e → ie', examples: ['lesen (du liest, er liest)', 'sehen (du siehst)'] },
  { shift: 'a → ä', examples: ['fahren (du fährst, er fährt)', 'schlafen (du schläfst)'] },
];

export const CASE_COMPARISON: CaseComparisonRow[] = [
  {
    genderLabel: 'Maskulinum (Masculino)',
    genderKey: 'der',
    nominativ: 'der / ein / kein / mein',
    akkusativ: 'den / einen / keinen / meinen',
    changed: true,
  },
  {
    genderLabel: 'Femininum (Femenino)',
    genderKey: 'die',
    nominativ: 'die / eine / keine / meine',
    akkusativ: 'die / eine / keine / meine',
    changed: false,
  },
  {
    genderLabel: 'Neutrum (Neutro)',
    genderKey: 'das',
    nominativ: 'das / ein / kein / mein',
    akkusativ: 'das / ein / kein / mein',
    changed: false,
  },
  {
    genderLabel: 'Plural',
    nominativ: 'die / — / keine / meine',
    akkusativ: 'die / — / keine / meine',
    changed: false,
  },
];

export const AKKUSATIV_VERBS = [
  'haben',
  'kaufen',
  'essen',
  'trinken',
  'lesen',
  'suchen',
  'brauchen',
  'möchten',
];

export const SENTENCE_BLUEPRINTS: SentenceBlueprint[] = [
  {
    id: 'v2-subject',
    mode: 'v2',
    tag: 'Orden estándar (Sujeto en P1)',
    label: 'Ich lerne heute Deutsch.',
    pos1: 'Ich',
    pos2: 'lerne',
    middle: 'heute Deutsch',
    end: '.',
    fullDe: 'Ich lerne heute Deutsch.',
    es: 'Yo aprendo hoy alemán.',
    explanation: 'El sujeto ocupa la Posición 1 y el verbo conjugado «lerne» ocupa estrictamente la Posición 2.',
  },
  {
    id: 'v2-time',
    mode: 'v2',
    tag: 'Inversión V2 (Tiempo en P1)',
    label: 'Heute lerne ich Deutsch.',
    pos1: 'Heute',
    pos2: 'lerne',
    middle: 'ich Deutsch',
    end: '.',
    fullDe: 'Heute lerne ich Deutsch.',
    es: 'Hoy aprendo yo alemán.',
    explanation: 'Al mover «Heute» a la Posición 1, el verbo «lerne» NO se mueve de la Posición 2 y el sujeto pasa justo detrás.',
  },
  {
    id: 'q-woher',
    mode: 'question',
    tag: 'W-Frage (Pregunta abierta)',
    label: 'Woher kommst du?',
    pos1: 'Woher',
    pos2: 'kommst',
    middle: 'du',
    end: '?',
    fullDe: 'Woher kommst du?',
    es: '¿De dónde vienes?',
    explanation: 'La partícula interrogativa (Wer, Was, Wo, Woher, Wann, Wie) va en Posición 1 y el verbo en Posición 2.',
  },
  {
    id: 'q-was',
    mode: 'question',
    tag: 'W-Frage (Pregunta abierta)',
    label: 'Was machst du?',
    pos1: 'Was',
    pos2: 'machst',
    middle: 'du',
    end: '?',
    fullDe: 'Was machst du?',
    es: '¿Qué haces?',
    explanation: 'Partícula «Was» en Posición 1 + verbo conjugado «machst» en Posición 2.',
  },
  {
    id: 'q-janein',
    mode: 'question',
    tag: 'Ja/Nein-Frage (Verbo en P1)',
    label: 'Kommst du aus Guatemala?',
    pos1: 'Kommst (Verbo P1)',
    pos2: 'du (Sujeto)',
    middle: 'aus Guatemala',
    end: '?',
    fullDe: 'Kommst du aus Guatemala?',
    es: '¿Vienes de Guatemala? — Ja, ich komme aus Guatemala.',
    explanation: 'En preguntas cerradas de Sí/No, el verbo conjugado abre la oración en Posición 1 seguido del sujeto.',
  },
  {
    id: 'sk-modal',
    mode: 'satzklammer',
    tag: 'Modalverb (können + Infinitivo)',
    label: 'Ich kann gut Deutsch sprechen.',
    pos1: 'Ich',
    pos2: 'kann',
    middle: 'gut Deutsch',
    end: 'sprechen.',
    fullDe: 'Ich kann gut Deutsch sprechen.',
    es: 'Puedo hablar bien alemán.',
    explanation: 'Pinza verbal (Satzklammer): el verbo modal conjugado va en Posición 2 y el infinitivo cierra la oración al final.',
  },
  {
    id: 'sk-trennbar',
    mode: 'satzklammer',
    tag: 'Trennbares Verb (aufstehen)',
    label: 'Ich stehe um 7 Uhr auf.',
    pos1: 'Ich',
    pos2: 'stehe',
    middle: 'um 7 Uhr',
    end: 'auf.',
    fullDe: 'Ich stehe um 7 Uhr auf.',
    es: 'Me levanto a las 7.',
    explanation: 'En verbos separables (aufstehen, einkaufen, anrufen, fernsehen), el prefijo se separa y viaja hasta el final.',
  },
  {
    id: 'sk-perfekt-haben',
    mode: 'satzklammer',
    tag: 'Perfekt con haben',
    label: 'Ich habe gearbeitet.',
    pos1: 'Ich',
    pos2: 'habe',
    middle: '—',
    end: 'gearbeitet.',
    fullDe: 'Ich habe gearbeitet.',
    es: 'He trabajado / Trabajé.',
    explanation: 'En pasado hablado (Perfekt), el auxiliar «haben» ocupa la Posición 2 y el Partizip II va al final.',
  },
  {
    id: 'sk-perfekt-sein',
    mode: 'satzklammer',
    tag: 'Perfekt con sein (movimiento)',
    label: 'Ich bin nach Berlin gefahren.',
    pos1: 'Ich',
    pos2: 'bin',
    middle: 'nach Berlin',
    end: 'gefahren.',
    fullDe: 'Ich bin nach Berlin gefahren.',
    es: 'He viajado / Fui a Berlín.',
    explanation: 'Con verbos de movimiento como «fahren», el auxiliar «sein» va en Posición 2 y «gefahren» cierra la pinza verbal.',
  },
];

export const V2_INTERACTIVE_OPTIONS = {
  starts: [
    { id: 'ich', label: 'Ich', isSubject: true, subjectRest: '' },
    { id: 'heute', label: 'Heute', isSubject: false, subjectRest: 'ich' },
    { id: 'morgen', label: 'Morgen', isSubject: false, subjectRest: 'ich' },
  ],
  verbs: [
    { id: 'lerne', label: 'lerne', object: 'Deutsch', esVerb: 'aprendo alemán' },
    { id: 'trinke', label: 'trinke', object: 'einen Kaffee', esVerb: 'tomo un café' },
    { id: 'kaufe', label: 'kaufe', object: 'ein Buch', esVerb: 'compro un libro' },
  ],
  extras: [
    { id: 'heute-mid', label: 'heute', onlyWhenSubjectFirst: true },
    { id: 'in-muenchen', label: 'in München', onlyWhenSubjectFirst: false },
    { id: 'gern', label: 'gern', onlyWhenSubjectFirst: false },
  ],
};
