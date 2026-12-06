import { useState } from 'react';
import { Send, Sparkles, Volume2, X } from 'lucide-react';
import { speakGerman } from '../utils/speech';

interface TutorModalProps {
  open: boolean;
  onClose: () => void;
}

interface TutorMessage {
  id: number;
  role: 'tutor' | 'user';
  text: string;
  germanSample?: string;
}

const QUICK_PROMPTS = [
  '¿Cómo funciona la regla V2?',
  '¿Cuándo uso kein vs. nicht?',
  'Reglas rápidas de der / die / das',
  '¿Cómo cambia el Akkusativ?',
  'Practica el diálogo Im Café',
  'Resumen del Plan de 90 Días',
];

function generateTutorReply(query: string): { text: string; germanSample?: string } {
  const q = query.toLowerCase();

  if (q.includes('v2') || q.includes('posicion') || q.includes('posición') || q.includes('verbo')) {
    return {
      text: 'En una oración enunciativa alemana, el verbo conjugado SIEMPRE va en la Posición 2, sin importar qué vaya en Posición 1. Si colocas «Heute» al inicio, el sujeto «ich» pasa justo detrás del verbo.',
      germanSample: 'Heute lerne ich Deutsch.',
    };
  }
  if (q.includes('kein') || q.includes('nicht') || q.includes('negaci')) {
    return {
      text: 'Usa «kein / keine / keinen» para negar sustantivos sin artículo o con artículo indefinido (Ich habe kein Auto). Usa «nicht» para negar verbos, adjetivos, adverbios o posesivos (Das ist nicht teuer).',
      germanSample: 'Wir haben kein Auto, aber das Hotel ist nicht teuer.',
    };
  }
  if (q.includes('der') || q.includes('die') || q.includes('das') || q.includes('genero') || q.includes('género')) {
    return {
      text: 'Usa siempre el código de colores: der = Azul (masculino, ej. -er, días/meses), die = Rojo (femenino, ej. -ung, -heit, -keit, -tion, -tät, -e) y das = Verde (neutro, 100% en -chen y -lein como das Mädchen).',
      germanSample: 'der Kaffee, die Universität, das Mädchen.',
    };
  }
  if (q.includes('akkusativ') || q.includes('acusativo') || q.includes('caso')) {
    return {
      text: '¡Regla de oro del Akkusativ! Solo cambia el masculino: der → den, ein → einen, kein → keinen, mein → meinen. Femenino (die), Neutro (das) y Plural (die) NO cambian.',
      germanSample: 'Ich trinke einen Kaffee und kaufe ein Buch.',
    };
  }
  if (q.includes('café') || q.includes('cafe') || q.includes('dialogo') || q.includes('diálogo')) {
    return {
      text: 'En el café puedes usar el chunk de supervivencia: «Hallo! Ich hätte gern einen Kaffee mit Milch, bitte.» (Jaló! Ij jéte guern áinen káfe mit milch, bíte.) Y para pagar: «Wie viel kostet das zusammen?»',
      germanSample: 'Hallo! Ich hätte gern einen Kaffee mit Milch, bitte.',
    };
  }
  if (q.includes('90') || q.includes('plan') || q.includes('rutina')) {
    return {
      text: 'Rutina diaria (35–45 min): 10 min SRS (Anki FSRS) + 15 min Input Comprensible (Nicos Weg A1) + 10 min Shadowing + 10 min Producción Activa. Mes 1: A0→A1.1 | Mes 2: A1.1→A1.2 | Mes 3: Consolidación Goethe A1.',
      germanSample: 'Ich lerne jeden Tag ein bisschen Deutsch.',
    };
  }
  if (q.includes('pinza') || q.includes('satzklammer') || q.includes('modal') || q.includes('separable')) {
    return {
      text: 'La pinza verbal (Satzklammer) coloca el verbo conjugado (modal, auxiliar o raíz) en Posición 2 y envía el infinitivo, prefijo separable o Partizip II al final de la oración.',
      germanSample: 'Ich kann gut Deutsch sprechen. Ich stehe um 7 Uhr auf.',
    };
  }
  if (q.includes('umlaut') || q.includes('pronuncia') || q.includes('fonet') || q.includes('ß')) {
    return {
      text: 'Recuerda las combinaciones clave: ei = «ai» (zwei → tsvai), ie = «i» larga (viel → fil), eu/äu = «oi» (Deutsch → doich), v = «f» (vier → fia), sch = «sh» (Schule → shúle), st/sp al inicio = «sht/shp».',
      germanSample: 'Deutsch, Straße, Schule, schön, Tür.',
    };
  }

  return {
    text: 'Soy tu Tutor IA de linguaVela (modo 100% local sin backend). Puedes preguntarme sobre la regla V2, Satzklammer, der/die/das, Akkusativ, kein vs. nicht, pronunciación A0, diálogos o el Plan de 90 Días.',
    germanSample: 'Wie heißt das auf Deutsch?',
  };
}

export function TutorModal({ open, onClose }: TutorModalProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 1,
      role: 'tutor',
      text: 'Hallo! Soy el Tutor IA de linguaVela. Pregúntame cualquier regla de A0–A1 (fonética, der/die/das, regla V2, Akkusativ, kein vs. nicht o diálogos) o elige un tema rápido abajo.',
      germanSample: 'Hallo! Ich helfe dir gern mit Deutsch.',
    },
  ]);

  if (!open) return null;

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateTutorReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: 'user', text: trimmed },
      {
        id: Date.now() + 1,
        role: 'tutor',
        text: reply.text,
        germanSample: reply.germanSample,
      },
    ]);
    setInput('');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Tutor IA de Alemán linguaVela"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={18} style={{ color: 'var(--accent-red-bright)' }} aria-hidden="true" />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' }}>
                Tutor IA · linguaVela Deutsch
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Asistente pedagógico 100% local basado en MCER y primeraslecciones.md
              </div>
            </div>
          </div>
          <button
            type="button"
            className="speak-btn"
            onClick={onClose}
            aria-label="Cerrar Tutor IA"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                className="token-chip"
                style={{ fontSize: '0.78rem', padding: '6px 11px' }}
                onClick={() => sendQuery(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`dialogue-bubble ${msg.role === 'user' ? 'user-bubble' : ''}`}
                style={{ maxWidth: '92%', padding: '12px 15px' }}
              >
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>{msg.text}</div>
                {msg.germanSample && (
                  <div
                    style={{
                      marginTop: '10px',
                      paddingTop: '8px',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#93c5fd' }}>
                      {msg.germanSample}
                    </span>
                    <button
                      type="button"
                      className="speak-btn"
                      onClick={() => speakGerman(msg.germanSample!)}
                      aria-label={`Escuchar: ${msg.germanSample}`}
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <form
          className="modal-footer"
          onSubmit={(e) => {
            e.preventDefault();
            sendQuery(input);
          }}
        >
          <input
            type="text"
            className="input-field"
            placeholder="Pregunta sobre V2, der/die/das, Akkusativ, kein/nicht..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm" aria-label="Enviar consulta">
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
