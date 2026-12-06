export interface SurvivalPhrase {
  id: number;
  de: string;
  es: string;
}

export interface DialogueLine {
  speaker: string;
  isUser?: boolean;
  de: string;
  phonetic: string;
  es: string;
}

export interface RealDialogue {
  id: string;
  titleEs: string;
  titleDe: string;
  lines: DialogueLine[];
}

export interface GoldChunkGroup {
  category: string;
  chunks: { de: string; es: string }[];
}

export const SURVIVAL_PHRASES: SurvivalPhrase[] = [
  { id: 1, de: 'Hallo! Ich heiße [Tu Nombre].', es: '¡Hola! Me llamo...' },
  { id: 2, de: 'Ich komme aus Guatemala.', es: 'Vengo de Guatemala.' },
  { id: 3, de: 'Ich spreche Spanisch und ein bisschen Deutsch.', es: 'Hablo español y un poco de alemán.' },
  { id: 4, de: 'Wie geht es dir? / Wie geht es Ihnen?', es: '¿Cómo estás? / ¿Cómo está usted?' },
  { id: 5, de: 'Mir geht es gut, danke!', es: '¡Estoy bien, gracias!' },
  { id: 6, de: 'Ich verstehe das nicht.', es: 'No entiendo eso.' },
  { id: 7, de: 'Können Sie das bitte wiederholen?', es: '¿Puede repetir eso, por favor?' },
  { id: 8, de: 'Sprechen Sie bitte etwas langsamer.', es: 'Por favor, hable un poco más despacio.' },
  { id: 9, de: 'Wie heißt das auf Deutsch?', es: '¿Cómo se dice esto en alemán?' },
  { id: 10, de: 'Was bedeutet „..."?', es: '¿Qué significa "..."?' },
  { id: 11, de: 'Ich hätte gern einen Kaffee, bitte.', es: 'Quisiera un café, por favor.' },
  { id: 12, de: 'Wie viel kostet das?', es: '¿Cuánto cuesta esto?' },
  { id: 13, de: 'Wo ist die Toilette, bitte?', es: '¿Dónde está el baño, por favor?' },
  { id: 14, de: 'Entschuldigung!', es: '¡Disculpe! / ¡Perdón!' },
  { id: 15, de: 'Vielen Dank! Tschüss!', es: '¡Muchas gracias! ¡Adiós!' },
];

export const REAL_DIALOGUES: RealDialogue[] = [
  {
    id: 'cafe',
    titleEs: 'Diálogo 1: En la cafetería',
    titleDe: 'Im Café',
    lines: [
      {
        speaker: 'Kellner',
        de: 'Guten Tag! Was möchten Sie?',
        phonetic: 'Gúten tak! Vas möjt-en zi?',
        es: '¡Buenas tardes! ¿Qué desea?',
      },
      {
        speaker: 'Tú',
        isUser: true,
        de: 'Hallo! Ich hätte gern einen Kaffee mit Milch, bitte.',
        phonetic: 'Jaló! Ij jéte guern áinen káfe mit milch, bíte.',
        es: '¡Hola! Quisiera un café con leche, por favor.',
      },
      {
        speaker: 'Kellner',
        de: 'Möchten Sie auch ein Brötchen?',
        phonetic: 'Möjt-en zi auj ain bröt-jen?',
        es: '¿Desea también un panecillo?',
      },
      {
        speaker: 'Tú',
        isUser: true,
        de: 'Ja, gern. Wie viel kostet das zusammen?',
        phonetic: 'Ya, guern. Vi fil kóstet das tsu-zámen?',
        es: 'Sí, con gusto. ¿Cuánto cuesta todo junto?',
      },
      {
        speaker: 'Kellner',
        de: 'Das macht 4 Euro 50.',
        phonetic: 'Das majt fía óiro fünftsij.',
        es: 'Son 4 euros con 50.',
      },
      {
        speaker: 'Tú',
        isUser: true,
        de: 'Hier, bitte. Danke schön!',
        phonetic: 'Jía, bíte. Dánke shön!',
        es: 'Aquí tiene. ¡Muchas gracias!',
      },
    ],
  },
  {
    id: 'vorstellen',
    titleEs: 'Diálogo 2: Presentación básica',
    titleDe: 'Sich vorstellen',
    lines: [
      {
        speaker: 'Anna',
        de: 'Hallo! Ich bin Anna. Wie heißt du?',
        phonetic: 'Jaló! Ij bin Ana. Vi haist du?',
        es: '¡Hola! Soy Anna. ¿Cómo te llamas?',
      },
      {
        speaker: 'Tú',
        isUser: true,
        de: 'Hallo Anna! Ich heiße Roberto. Ich komme aus Guatemala.',
        phonetic: 'Jaló Ana! Ij háise Roberto. Ij kóme aus Guatemala.',
        es: '¡Hola Anna! Me llamo Roberto. Soy de Guatemala.',
      },
      {
        speaker: 'Anna',
        de: 'Cool! Sprichst du schon ein bisschen Deutsch?',
        phonetic: 'Kul! Shprijst du shon ain bísjen doich?',
        es: '¡Genial! ¿Ya hablas un poco de alemán?',
      },
      {
        speaker: 'Tú',
        isUser: true,
        de: 'Nur ein bisschen. Ich lerne seit dieser Woche Deutsch.',
        phonetic: 'Núa ain bísjen. Ij lérne zait díza vóje doich.',
        es: 'Solo un poco. Aprendo alemán desde esta semana.',
      },
    ],
  },
];

export const GOLD_CHUNKS: GoldChunkGroup[] = [
  {
    category: 'Opinar y reaccionar',
    chunks: [
      { de: 'Das ist eine gute Idee!', es: '¡Es una buena idea!' },
      { de: 'Das stimmt. / Genau!', es: 'Es cierto. / ¡Exacto!' },
      { de: 'Ich glaube, dass...', es: 'Creo que...' },
      { de: 'Kein Problem! / Alles klar!', es: '¡Sin problema! / ¡Todo claro!' },
    ],
  },
  {
    category: 'Pedir y comprar',
    chunks: [
      { de: 'Ich möchte bitte bezahlen.', es: 'Quisiera pagar, por favor.' },
      { de: 'Zusammen oder getrennt?', es: '¿Junto o por separado?' },
      { de: 'Mit Karte oder bar?', es: '¿Con tarjeta o en efectivo?' },
    ],
  },
  {
    category: 'Emergencias',
    chunks: [
      { de: 'Können Sie mir helfen?', es: '¿Puede ayudarme?' },
      { de: 'Ich habe eine Frage.', es: 'Tengo una pregunta.' },
      { de: 'Ich habe es vergessen.', es: 'Lo he olvidado.' },
    ],
  },
];
