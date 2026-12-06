import type { GenderKey } from './phoneticsData';

export interface Ex1Item {
  id: string;
  word: string;
  expected: string;
  accepted: string[];
  ruleHint: string;
}

export interface Ex2Item {
  id: string;
  noun: string;
  clue: string;
  expected: GenderKey;
}

export interface Ex3Item {
  id: string;
  promptTokens: string[];
  guideLabel: string;
  expectedSentence: string;
}

export interface Ex4Item {
  id: string;
  before: string;
  options: [string, string];
  after: string;
  expected: string;
  explanation: string;
}

export interface Ex5Item {
  id: string;
  hint: string;
  part1: string;
  part2: string;
  part3: string;
  expectedPos2: string;
  expectedEnd: string;
}

export interface Ex6Item {
  id: string;
  question: string;
  modelAnswer: string;
  requiredKeywords: string[][];
}

export const EX1_ITEMS: Ex1Item[] = [
  { id: '1', word: 'zwei', expected: 'tsvai', accepted: ['tsvai', 'tsbai'], ruleHint: 'z = «ts», ei = «ai»' },
  { id: '2', word: 'Schule', expected: 'shúle', accepted: ['shule', 'shúle'], ruleHint: 'sch = «sh»' },
  { id: '3', word: 'Straße', expected: 'shtráse', accepted: ['shtrase', 'shtráse', 'shtrasse'], ruleHint: 'st inicial = «sht», ß = «s» fuerte' },
  { id: '4', word: 'Deutsch', expected: 'doich', accepted: ['doich', 'doitsh', 'doish'], ruleHint: 'eu = «oi», sch = «sh»' },
  { id: '5', word: 'vier', expected: 'fia', accepted: ['fia', 'fía', 'fir'], ruleHint: 'v = «f», ie = «i» larga' },
  { id: '6', word: 'viel', expected: 'fil', accepted: ['fil', 'fiil'], ruleHint: 'v = «f», ie = «i» larga' },
];

export const EX2_ITEMS: Ex2Item[] = [
  { id: '1', noun: 'Information', clue: 'termina en -tion', expected: 'die' },
  { id: '2', noun: 'Mädchen', clue: 'termina en -chen', expected: 'das' },
  { id: '3', noun: 'Kaffee', clue: 'bebida / masculino', expected: 'der' },
  { id: '4', noun: 'Lampe', clue: 'termina en -e', expected: 'die' },
  { id: '5', noun: 'Universität', clue: 'termina en -tät', expected: 'die' },
  { id: '6', noun: 'Wasser', clue: 'neutro', expected: 'das' },
];

export const EX3_ITEMS: Ex3Item[] = [
  {
    id: '1',
    promptTokens: ['Deutsch', 'Ich', 'lerne', 'heute'],
    guideLabel: 'Orden estándar (empieza con «Ich»)',
    expectedSentence: 'Ich lerne heute Deutsch.',
  },
  {
    id: '2',
    promptTokens: ['Heute', 'lerne', 'Deutsch', 'ich'],
    guideLabel: 'Inversión V2 (empieza con «Heute»)',
    expectedSentence: 'Heute lerne ich Deutsch.',
  },
  {
    id: '3',
    promptTokens: ['du', 'kommst', 'Woher', '?'],
    guideLabel: 'Pregunta abierta (W-Frage)',
    expectedSentence: 'Woher kommst du?',
  },
  {
    id: '4',
    promptTokens: ['aus', 'Kommst', 'Guatemala', 'du', '?'],
    guideLabel: 'Pregunta cerrada (Ja/Nein-Frage)',
    expectedSentence: 'Kommst du aus Guatemala?',
  },
];

export const EX4_ITEMS: Ex4Item[] = [
  {
    id: '1',
    before: 'Ich trinke',
    options: ['ein', 'einen'],
    after: 'Kaffee.',
    expected: 'einen',
    explanation: 'Kaffee es masculino (der Kaffee); como objeto directo (Akkusativ), «ein» cambia a «einen».',
  },
  {
    id: '2',
    before: 'Er kauft',
    options: ['ein', 'einen'],
    after: 'Buch.',
    expected: 'ein',
    explanation: 'Buch es neutro (das Buch); en Akkusativ el neutro no cambia.',
  },
  {
    id: '3',
    before: 'Wir haben',
    options: ['kein', 'nicht'],
    after: 'Auto.',
    expected: 'kein',
    explanation: '«kein» niega sustantivos sin artículo o con artículo indefinido (das Auto).',
  },
  {
    id: '4',
    before: 'Das Hotel ist',
    options: ['kein', 'nicht'],
    after: 'teuer.',
    expected: 'nicht',
    explanation: '«nicht» niega adjetivos («teuer» = caro), verbos y adverbios.',
  },
  {
    id: '5',
    before: 'Ich suche',
    options: ['der', 'den'],
    after: 'Schlüssel (masculino).',
    expected: 'den',
    explanation: 'Schlüssel es masculino; con el verbo «suchen» (Akkusativ), «der» pasa a «den».',
  },
];

export const EX5_ITEMS: Ex5Item[] = [
  {
    id: '1',
    hint: '(können / sprechen)',
    part1: 'Ich',
    part2: 'gut Deutsch',
    part3: '.',
    expectedPos2: 'kann',
    expectedEnd: 'sprechen',
  },
  {
    id: '2',
    hint: '(aufstehen)',
    part1: 'Maria',
    part2: 'um 7:00 Uhr',
    part3: '.',
    expectedPos2: 'steht',
    expectedEnd: 'auf',
  },
  {
    id: '3',
    hint: '(möchten / bezahlen)',
    part1: 'Wir',
    part2: 'bitte',
    part3: '.',
    expectedPos2: 'möchten',
    expectedEnd: 'bezahlen',
  },
];

export const EX6_EMAIL =
  'Hallo Maria! Ich wohne jetzt seit zwei Wochen in München. Meine Wohnung ist nicht sehr groß, aber modern. Jeden Morgen stehe ich um sieben Uhr auf und trinke einen Kaffee. Um acht Uhr fahre ich mit der U-Bahn zur Sprachschule. Der Deutschkurs beginnt um neun Uhr. Liebe Grüße, Lukas.';

export const EX6_ITEMS: Ex6Item[] = [
  {
    id: '1',
    question: 'Wo wohnt Lukas jetzt?',
    modelAnswer: 'Er wohnt in München.',
    requiredKeywords: [['münchen', 'muenchen', 'munchen']],
  },
  {
    id: '2',
    question: 'Wie fährt er zur Sprachschule?',
    modelAnswer: 'Er fährt mit der U-Bahn.',
    requiredKeywords: [['u-bahn', 'ubahn', 'u bahn']],
  },
  {
    id: '3',
    question: 'Wann beginnt der Deutschkurs?',
    modelAnswer: 'Der Deutschkurs beginnt um 9:00 Uhr.',
    requiredKeywords: [['9:00', '9 uhr', 'neun', '09:00']],
  },
];

export const EX7_PROMPT =
  'Redacta un mensaje corto (30–40 palabras) invitando a un amigo a tu fiesta de cumpleaños el próximo sábado a las 19:00 h. Incluye dónde es y pídele que traiga algo de beber.';

export const EX7_MODEL_ANSWER =
  'Lieber Carlos, am nächsten Samstag habe ich Geburtstag! Ich mache eine Party zu Hause. Die Party beginnt um 19:00 Uhr. Kannst du kommen? Bitte bring etwas zu trinken mit. Viele Grüße!';
