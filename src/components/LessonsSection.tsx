import { useState } from 'react';
import { CheckCircle2, Circle, MessageCircle, Volume2 } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';
import { GOLD_CHUNKS, REAL_DIALOGUES, SURVIVAL_PHRASES } from '../data/lessonsData';
import { speakGerman } from '../utils/speech';

interface LessonsSectionProps {
  lang: UILang;
  learnedChunks: number[];
  onToggleLearnedChunk: (id: number) => void;
}

export function LessonsSection({ lang, learnedChunks, onToggleLearnedChunk }: LessonsSectionProps) {
  const s = UI_COPY[lang].sections;
  const listenLabel = UI_COPY[lang].common.listen;
  const [subTab, setSubTab] = useState<'phrases' | 'dialogues' | 'chunks'>('phrases');
  const [activeDialogueId, setActiveDialogueId] = useState<string>(REAL_DIALOGUES[0].id);
  const [showPhonetic, setShowPhonetic] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  const currentDialogue =
    REAL_DIALOGUES.find((d) => d.id === activeDialogueId) || REAL_DIALOGUES[0];

  return (
    <section id="lecciones" className="section section-obsidian">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <MessageCircle size={14} aria-hidden="true" />
            <span>{s.lessonsEyebrow}</span>
          </div>
          <h2 className="section-title">{s.lessonsTitle}</h2>
          <p className="section-desc">{s.lessonsDesc}</p>
        </div>

        <div className="tabs-row" role="tablist" aria-label="Módulo de Lecciones A0">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'phrases'}
            className={`tab-btn ${subTab === 'phrases' ? 'active' : ''}`}
            onClick={() => setSubTab('phrases')}
          >
            15 Frases de Supervivencia ({learnedChunks.length}/15)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'dialogues'}
            className={`tab-btn ${subTab === 'dialogues' ? 'active' : ''}`}
            onClick={() => setSubTab('dialogues')}
          >
            Diálogos Reales (Im Café / Presentación)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'chunks'}
            className={`tab-btn ${subTab === 'chunks' ? 'active' : ''}`}
            onClick={() => setSubTab('chunks')}
          >
            Chunks de Oro
          </button>
        </div>

        {subTab === 'phrases' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {SURVIVAL_PHRASES.map((phrase) => {
              const isLearned = learnedChunks.includes(phrase.id);
              return (
                <div key={phrase.id} className={`phrase-item ${isLearned ? 'learned' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)',
                        width: '24px',
                        flexShrink: 0,
                      }}
                    >
                      {String(phrase.id).padStart(2, '0')}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#fff' }}>
                        {phrase.de}
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {phrase.es}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    <button
                      type="button"
                      className="speak-btn"
                      onClick={() => speakGerman(phrase.de)}
                      aria-label={`${listenLabel}: ${phrase.de}`}
                      title={listenLabel}
                    >
                      <Volume2 size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="tab-btn"
                      style={{
                        padding: '6px 12px',
                        fontSize: '0.78rem',
                        borderColor: isLearned ? 'var(--das-green)' : undefined,
                        color: isLearned ? '#6ee7b7' : undefined,
                      }}
                      onClick={() => onToggleLearnedChunk(phrase.id)}
                    >
                      {isLearned ? (
                        <CheckCircle2 size={14} aria-hidden="true" />
                      ) : (
                        <Circle size={14} aria-hidden="true" />
                      )}
                      <span>{isLearned ? 'Dominada' : 'Marcar'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {subTab === 'dialogues' && (
          <div className="card">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {REAL_DIALOGUES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`tab-btn ${activeDialogueId === d.id ? 'active' : ''}`}
                    onClick={() => setActiveDialogueId(d.id)}
                  >
                    {d.titleEs} ({d.titleDe})
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  type="button"
                  className={`tab-btn ${showPhonetic ? 'active' : ''}`}
                  style={{ padding: '7px 12px', fontSize: '0.8rem' }}
                  onClick={() => setShowPhonetic((v) => !v)}
                >
                  Pronunciación figurada
                </button>
                <button
                  type="button"
                  className={`tab-btn ${showTranslation ? 'active' : ''}`}
                  style={{ padding: '7px 12px', fontSize: '0.8rem' }}
                  onClick={() => setShowTranslation((v) => !v)}
                >
                  Traducción ES
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {currentDialogue.lines.map((line, idx) => (
                <div
                  key={`${currentDialogue.id}-${idx}`}
                  className={`dialogue-bubble ${line.isUser ? 'user-bubble' : ''}`}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '6px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: line.isUser ? 'var(--accent-red-bright)' : '#93c5fd',
                      }}
                    >
                      {line.speaker}
                    </span>
                    <button
                      type="button"
                      className="speak-btn"
                      onClick={() => speakGerman(line.de)}
                      aria-label={`${listenLabel}: ${line.de}`}
                      title={listenLabel}
                    >
                      <Volume2 size={13} aria-hidden="true" />
                    </button>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                    {line.de}
                  </div>
                  {showPhonetic && (
                    <div className="phonetic-code" style={{ marginBottom: '4px' }}>
                      ({line.phonetic})
                    </div>
                  )}
                  {showTranslation && (
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {line.es}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {subTab === 'chunks' && (
          <div className="grid-3">
            {GOLD_CHUNKS.map((group) => (
              <div key={group.category} className="card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    fontWeight: 700,
                    marginBottom: '14px',
                    color: '#fff',
                  }}
                >
                  {group.category}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {group.chunks.map((c) => (
                    <div
                      key={c.de}
                      className="card-elevated"
                      style={{
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{c.de}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          {c.es}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="speak-btn"
                        onClick={() => speakGerman(c.de)}
                        aria-label={`${listenLabel}: ${c.de}`}
                        title={listenLabel}
                      >
                        <Volume2 size={13} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
