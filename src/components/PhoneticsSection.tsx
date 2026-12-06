import { useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';
import {
  COGNATE_SUFFIX_RULES,
  CONSONANT_SHIFTS,
  GOLDEN_READING_RULES,
  IDENTICAL_COGNATES,
  SPECIAL_SOUNDS,
} from '../data/phoneticsData';
import { speakGerman } from '../utils/speech';

interface PhoneticsSectionProps {
  lang: UILang;
}

export function PhoneticsSection({ lang }: PhoneticsSectionProps) {
  const s = UI_COPY[lang].sections;
  const listenLabel = UI_COPY[lang].common.listen;
  const [tab, setTab] = useState<'golden' | 'umlaute' | 'cognates'>('golden');

  return (
    <section id="empezar" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>{s.phoneticsEyebrow}</span>
          </div>
          <h2 className="section-title">{s.phoneticsTitle}</h2>
          <p className="section-desc">{s.phoneticsDesc}</p>
        </div>

        <div className="tabs-row" role="tablist" aria-label="Módulos de Fonética A0">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'golden'}
            className={`tab-btn ${tab === 'golden' ? 'active' : ''}`}
            onClick={() => setTab('golden')}
          >
            8 Reglas de Oro de Lectura
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'umlaute'}
            className={`tab-btn ${tab === 'umlaute' ? 'active' : ''}`}
            onClick={() => setTab('umlaute')}
          >
            Umlaute (ä, ö, ü), ß y Consonantes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'cognates'}
            className={`tab-btn ${tab === 'cognates' ? 'active' : ''}`}
            onClick={() => setTab('cognates')}
          >
            Hack de los Cognados (~300 palabras)
          </button>
        </div>

        {/* 8 Golden Rules */}
        {tab === 'golden' && (
          <div className="grid-2">
            {GOLDEN_READING_RULES.map((rule, idx) => (
              <div key={rule.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.35rem',
                        fontWeight: 800,
                        color: '#fff',
                      }}
                    >
                      {rule.combination}
                    </span>
                  </div>
                  <span className="badge" style={{ borderColor: 'var(--accent-red)' }}>
                    Suena: {rule.soundEs}
                  </span>
                </div>

                {rule.note && (
                  <p style={{ fontSize: '0.84rem', color: '#fbbf24', marginBottom: '12px' }}>
                    Nota: {rule.note}
                  </p>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {rule.examples.map((ex) => (
                    <button
                      key={ex.de}
                      type="button"
                      className="example-pill"
                      onClick={() => speakGerman(ex.de)}
                      title={`${listenLabel}: ${ex.de}`}
                    >
                      <Volume2 size={13} style={{ color: 'var(--accent-red-bright)' }} aria-hidden="true" />
                      <strong>{ex.de}</strong>
                      <span className="phonetic-code">({ex.phonetic})</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Umlaute, Eszett, Key Consonants */}
        {tab === 'umlaute' && (
          <div className="grid-3">
            {SPECIAL_SOUNDS.map((item) => (
              <div key={item.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.45rem',
                      fontWeight: 800,
                      color: 'var(--accent-red-bright)',
                    }}
                  >
                    {item.symbol}
                  </span>
                  <span className="badge">{item.title}</span>
                </div>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '14px',
                    lineHeight: 1.55,
                  }}
                >
                  {item.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {item.examples.map((ex) => (
                    <button
                      key={ex.de}
                      type="button"
                      className="example-pill"
                      onClick={() => speakGerman(ex.de)}
                      title={`${listenLabel}: ${ex.de}`}
                    >
                      <Volume2 size={12} style={{ color: 'var(--accent-red-bright)' }} aria-hidden="true" />
                      <span>{ex.de}</span>
                      {ex.phonetic && <span className="phonetic-code">→ {ex.phonetic}</span>}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cognates Hack */}
        {tab === 'cognates' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card">
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                1. Palabras idénticas o casi idénticas (con código de color)
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Haz clic en cualquier palabra para escucharla en alemán. Recuerda siempre memorizar el sustantivo junto con su artículo.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {IDENTICAL_COGNATES.map((c) => (
                  <button
                    key={c.noun}
                    type="button"
                    className={`badge gender-${c.article}`}
                    style={{ padding: '8px 13px', fontSize: '0.86rem' }}
                    onClick={() => speakGerman(`${c.article} ${c.noun}`)}
                    title={`${listenLabel}: ${c.article} ${c.noun}`}
                  >
                    <span className={`dot dot-${c.article}`} />
                    <span>
                      {c.article} <strong>{c.noun}</strong>
                    </span>
                    <Volume2 size={12} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div className="card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    marginBottom: '14px',
                  }}
                >
                  2. Terminaciones predecibles (Español → Alemán)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {COGNATE_SUFFIX_RULES.map((r) => (
                    <div key={r.deEnding} className="card-elevated" style={{ padding: '14px' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          marginBottom: '8px',
                        }}
                      >
                        <span style={{ fontWeight: 700 }}>
                          {r.esEnding} →{' '}
                          <span style={{ color: 'var(--accent-red-bright)', fontFamily: 'var(--font-mono)' }}>
                            {r.deEnding}
                          </span>
                        </span>
                        {r.gender ? (
                          <span className={`badge gender-${r.gender}`}>
                            <span className={`dot dot-${r.gender}`} />
                            {r.note}
                          </span>
                        ) : (
                          <span className="badge">{r.note}</span>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {r.examples.map((ex) => (
                          <button
                            key={ex}
                            type="button"
                            className="example-pill"
                            style={{ fontSize: '0.8rem', padding: '4px 9px' }}
                            onClick={() => speakGerman(ex)}
                          >
                            {ex}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    marginBottom: '14px',
                  }}
                >
                  3. Cambio consonántico (Inglés → Alemán)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {CONSONANT_SHIFTS.map((cs) => (
                    <div key={cs.shift} className="card-elevated" style={{ padding: '14px' }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          color: 'var(--accent-red-bright)',
                          marginBottom: '8px',
                        }}
                      >
                        {cs.shift}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {cs.pairs.map((p) => {
                          const fullDe = p.article ? `${p.article} ${p.de}` : p.de;
                          return (
                            <button
                              key={p.en}
                              type="button"
                              className="example-pill"
                              onClick={() => speakGerman(fullDe)}
                            >
                              <span style={{ color: 'var(--text-secondary)' }}>{p.en}</span>
                              <span>→</span>
                              <strong
                                style={{
                                  color: p.article
                                    ? p.article === 'der'
                                      ? '#93c5fd'
                                      : p.article === 'die'
                                        ? '#fca5a5'
                                        : '#6ee7b7'
                                    : '#fff',
                                }}
                              >
                                {fullDe}
                              </strong>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
