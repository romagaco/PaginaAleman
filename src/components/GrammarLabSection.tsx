import { useMemo, useState } from 'react';
import { ArrowLeftRight, FlaskConical, Layers, Shuffle, Table2, Volume2 } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';
import type { GenderKey } from '../data/phoneticsData';
import {
  AKKUSATIV_VERBS,
  CASE_COMPARISON,
  COLOR_NOUN_CARDS,
  CONJUGATION_TABLE,
  GENDER_QUICK_RULES,
  SENTENCE_BLUEPRINTS,
  V2_INTERACTIVE_OPTIONS,
  VOWEL_CHANGE_VERBS,
} from '../data/grammarData';
import { speakGerman } from '../utils/speech';

interface GrammarLabSectionProps {
  lang: UILang;
  genderScore: { correct: number; total: number };
  onRecordGenderAnswer: (isCorrect: boolean) => void;
}

export function GrammarLabSection({
  lang,
  genderScore,
  onRecordGenderAnswer,
}: GrammarLabSectionProps) {
  const s = UI_COPY[lang].sections;
  const listenLabel = UI_COPY[lang].common.listen;

  const [labTab, setLabTab] = useState<'colors' | 'builder' | 'tables'>('colors');

  // Submodule A: Color Nouns & Trainer
  const [nounCategory, setNounCategory] = useState<'all' | 'personas' | 'comida'>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | GenderKey>('all');
  const [trainerMode, setTrainerMode] = useState(false);
  const [trainerAnswers, setTrainerAnswers] = useState<Record<string, GenderKey>>({});

  // Submodule B: V2 & Satzklammer Builder
  const [builderMode, setBuilderMode] = useState<'v2' | 'question' | 'satzklammer'>('v2');
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>('v2-subject');
  const [v2StartId, setV2StartId] = useState<string>('ich');
  const [v2VerbId, setV2VerbId] = useState<string>('lerne');
  const [v2ExtraId, setV2ExtraId] = useState<string>('heute-mid');

  const filteredNouns = useMemo(() => {
    return COLOR_NOUN_CARDS.filter((item) => {
      if (nounCategory !== 'all' && item.category !== nounCategory) return false;
      if (genderFilter !== 'all' && item.article !== genderFilter) return false;
      return true;
    });
  }, [nounCategory, genderFilter]);

  const modeBlueprints = useMemo(
    () => SENTENCE_BLUEPRINTS.filter((b) => b.mode === builderMode),
    [builderMode],
  );

  const activeBlueprint =
    modeBlueprints.find((b) => b.id === selectedBlueprintId) || modeBlueprints[0];

  const handleSwitchBuilderMode = (mode: 'v2' | 'question' | 'satzklammer') => {
    setBuilderMode(mode);
    const first = SENTENCE_BLUEPRINTS.find((b) => b.mode === mode);
    if (first) setSelectedBlueprintId(first.id);
  };

  // Interactive custom V2 live sentence
  const liveV2 = useMemo(() => {
    const start =
      V2_INTERACTIVE_OPTIONS.starts.find((x) => x.id === v2StartId) ||
      V2_INTERACTIVE_OPTIONS.starts[0];
    const verb =
      V2_INTERACTIVE_OPTIONS.verbs.find((x) => x.id === v2VerbId) ||
      V2_INTERACTIVE_OPTIONS.verbs[0];
    const extra =
      V2_INTERACTIVE_OPTIONS.extras.find((x) => x.id === v2ExtraId) ||
      V2_INTERACTIVE_OPTIONS.extras[0];

    const extraText =
      !start.isSubject && extra.onlyWhenSubjectFirst ? 'gern' : extra.label;
    const middleParts = [start.subjectRest, extraText, verb.object].filter(Boolean);
    const middle = middleParts.join(' ');
    const full = `${start.label} ${verb.label} ${middle}.`;

    return {
      pos1: start.label,
      pos2: verb.label,
      middle,
      full,
      isInverted: !start.isSubject,
    };
  }, [v2StartId, v2VerbId, v2ExtraId]);

  const handleTrainerGuess = (cardId: string, guess: GenderKey, expected: GenderKey) => {
    if (trainerAnswers[cardId]) return;
    setTrainerAnswers((prev) => ({ ...prev, [cardId]: guess }));
    onRecordGenderAnswer(guess === expected);
  };

  return (
    <section id="gramatica" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <FlaskConical size={14} aria-hidden="true" />
            <span>{s.grammarEyebrow}</span>
          </div>
          <h2 className="section-title">{s.grammarTitle}</h2>
          <p className="section-desc">{s.grammarDesc}</p>
        </div>

        <div className="tabs-row" role="tablist" aria-label="Laboratorio de Gramática Visual">
          <button
            type="button"
            role="tab"
            aria-selected={labTab === 'colors'}
            className={`tab-btn ${labTab === 'colors' ? 'active' : ''}`}
            onClick={() => setLabTab('colors')}
          >
            <Layers size={15} aria-hidden="true" />
            <span>Sustantivos por Color (der / die / das)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={labTab === 'builder'}
            className={`tab-btn ${labTab === 'builder' ? 'active' : ''}`}
            onClick={() => setLabTab('builder')}
          >
            <ArrowLeftRight size={15} aria-hidden="true" />
            <span>Constructor V2 y Pinza Verbal (Satzklammer)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={labTab === 'tables'}
            className={`tab-btn ${labTab === 'tables' ? 'active' : ''}`}
            onClick={() => setLabTab('tables')}
          >
            <Table2 size={15} aria-hidden="true" />
            <span>sein / haben · Akkusativ · kein vs. nicht</span>
          </button>
        </div>

        {/* SUBMODULE A: Color-Coded Nouns & Gender Trainer */}
        {labTab === 'colors' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Legend + Quick Rules */}
            <div className="grid-2">
              <div className="card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    marginBottom: '10px',
                  }}
                >
                  Código de Color Obligatorio (Palacio de la Memoria)
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                  Todo sustantivo alemán se escribe con <strong>Mayúscula Inicial</strong> y siempre se estudia junto a su artículo:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="badge gender-der" style={{ padding: '10px 14px', justifyContent: 'space-between' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <span className="dot dot-der" />
                      <strong>der / ein</strong> (Maskulinum · Azul)
                    </span>
                    <span>der Mann, der Tisch, der Kaffee</span>
                  </div>
                  <div className="badge gender-die" style={{ padding: '10px 14px', justifyContent: 'space-between' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <span className="dot dot-die" />
                      <strong>die / eine</strong> (Femininum · Rojo)
                    </span>
                    <span>die Frau, die Lampe, die Milch</span>
                  </div>
                  <div className="badge gender-das" style={{ padding: '10px 14px', justifyContent: 'space-between' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <span className="dot dot-das" />
                      <strong>das / ein</strong> (Neutrum · Verde)
                    </span>
                    <span>das Kind, das Buch, das Wasser</span>
                  </div>
                  <div className="badge" style={{ padding: '10px 14px', justifyContent: 'space-between' }}>
                    <span>
                      <strong>Plural: die / —</strong> (sin artículo indefinido)
                    </span>
                    <span style={{ color: 'var(--text-secondary)' }}>die Bücher, die Kinder</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    marginBottom: '12px',
                  }}
                >
                  Reglas Rápidas de Género (&gt;80% de acierto)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {GENDER_QUICK_RULES.map((r) => (
                    <div key={r.endings} className="card-elevated" style={{ padding: '12px 14px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          flexWrap: 'wrap',
                          marginBottom: '4px',
                        }}
                      >
                        <strong style={{ fontSize: '0.88rem' }}>{r.endings}</strong>
                        <span className={`badge gender-${r.gender}`}>
                          <span className={`dot dot-${r.gender}`} />
                          {r.gender} · {r.accuracy}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Ej.: {r.example}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter & Trainer Controls */}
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
                  <button
                    type="button"
                    className={`tab-btn ${nounCategory === 'all' ? 'active' : ''}`}
                    style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                    onClick={() => setNounCategory('all')}
                  >
                    Todos ({COLOR_NOUN_CARDS.length})
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${nounCategory === 'personas' ? 'active' : ''}`}
                    style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                    onClick={() => setNounCategory('personas')}
                  >
                    Personas, Tiempo y Naturaleza
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${nounCategory === 'comida' ? 'active' : ''}`}
                    style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                    onClick={() => setNounCategory('comida')}
                  >
                    Comida, Trabajo y Tecnología
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                  {(['all', 'der', 'die', 'das'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`badge ${g === 'all' ? '' : `gender-${g}`}`}
                      style={{
                        padding: '6px 12px',
                        borderColor: genderFilter === g ? '#fff' : undefined,
                      }}
                      onClick={() => setGenderFilter(g)}
                    >
                      {g === 'all' ? 'Todos' : g}
                    </button>
                  ))}

                  <button
                    type="button"
                    className={`btn btn-sm ${trainerMode ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => {
                      setTrainerMode((m) => !m);
                      setTrainerAnswers({});
                    }}
                  >
                    <Shuffle size={14} aria-hidden="true" />
                    <span>{trainerMode ? 'Modo Estudio' : 'Modo Entrenador'}</span>
                  </button>
                </div>
              </div>

              {trainerMode && (
                <div
                  className="feedback-box"
                  style={{
                    marginTop: 0,
                    marginBottom: '18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <span>
                    <strong>Modo Entrenador activo:</strong> elige el artículo correcto (<code>der</code>, <code>die</code> o <code>das</code>) para cada sustantivo.
                  </span>
                  <span className="badge">
                    Aciertos acumulados: {genderScore.correct} / {genderScore.total}
                  </span>
                </div>
              )}

              <div className="noun-grid">
                {filteredNouns.map((card) => {
                  const userGuess = trainerAnswers[card.id];
                  const isAnswered = Boolean(userGuess);
                  const isCorrect = userGuess === card.article;
                  const showColor = !trainerMode || isAnswered;

                  return (
                    <div
                      key={card.id}
                      className={`noun-card ${showColor ? `card-${card.article}` : ''}`}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                        }}
                      >
                        {showColor ? (
                          <span className={`badge gender-${card.article}`}>
                            <span className={`dot dot-${card.article}`} />
                            {card.article} / {card.indefinite}
                          </span>
                        ) : (
                          <span className="badge">¿der / die / das?</span>
                        )}
                        <button
                          type="button"
                          className="speak-btn"
                          style={{ width: '26px', height: '26px' }}
                          onClick={() => speakGerman(`${card.article} ${card.noun}`)}
                          aria-label={`${listenLabel}: ${card.article} ${card.noun}`}
                          title={listenLabel}
                        >
                          <Volume2 size={12} aria-hidden="true" />
                        </button>
                      </div>

                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#fff' }}>
                          {card.noun}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          {card.es}
                        </div>
                      </div>

                      {trainerMode && !isAnswered && (
                        <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                          {(['der', 'die', 'das'] as const).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              className={`badge gender-${opt}`}
                              style={{ flex: 1, justifyContent: 'center', padding: '5px 0' }}
                              onClick={() => handleTrainerGuess(card.id, opt, card.article)}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                      {trainerMode && isAnswered && (
                        <div
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: isCorrect ? '#6ee7b7' : '#fca5a5',
                          }}
                        >
                          {isCorrect
                            ? '✓ ¡Correcto!'
                            : `✗ Elegiste "${userGuess}". Es "${card.article} ${card.noun}".`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SUBMODULE B: Interactive V2 & Satzklammer Sentence Builder */}
        {labTab === 'builder' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card">
              <div className="tabs-row" style={{ marginBottom: '18px' }}>
                <button
                  type="button"
                  className={`tab-btn ${builderMode === 'v2' ? 'active' : ''}`}
                  onClick={() => handleSwitchBuilderMode('v2')}
                >
                  Regla V2 (Enunciativa)
                </button>
                <button
                  type="button"
                  className={`tab-btn ${builderMode === 'question' ? 'active' : ''}`}
                  onClick={() => handleSwitchBuilderMode('question')}
                >
                  Preguntas (W-Fragen / Ja-Nein)
                </button>
                <button
                  type="button"
                  className={`tab-btn ${builderMode === 'satzklammer' ? 'active' : ''}`}
                  onClick={() => handleSwitchBuilderMode('satzklammer')}
                >
                  Pinza Verbal (Satzklammer)
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                {modeBlueprints.map((bp) => (
                  <button
                    key={bp.id}
                    type="button"
                    className={`token-chip ${activeBlueprint.id === bp.id ? 'selected' : ''}`}
                    onClick={() => setSelectedBlueprintId(bp.id)}
                  >
                    {bp.tag}
                  </button>
                ))}
              </div>

              {/* Visual Position Slots */}
              <div className="v2-slots">
                <div className="v2-slot">
                  <span className="v2-slot-label">Posición 1</span>
                  <span className="v2-slot-word">{activeBlueprint.pos1}</span>
                </div>
                <div className="v2-slot v2-slot-pos2">
                  <span className="v2-slot-label" style={{ color: '#fca5a5' }}>
                    {activeBlueprint.id === 'q-janein'
                      ? 'Posición 2 · Sujeto'
                      : 'Posición 2 · VERBO CONJUGADO'}
                  </span>
                  <span className="v2-slot-word">{activeBlueprint.pos2}</span>
                </div>
                <div className="v2-slot">
                  <span className="v2-slot-label">Campo Medio</span>
                  <span className="v2-slot-word">{activeBlueprint.middle}</span>
                </div>
                <div
                  className={`v2-slot ${builderMode === 'satzklammer' ? 'v2-slot-end' : ''}`}
                >
                  <span
                    className="v2-slot-label"
                    style={{
                      color: builderMode === 'satzklammer' ? '#93c5fd' : undefined,
                    }}
                  >
                    {builderMode === 'satzklammer' ? 'Final · Cierre Pinza Verbal' : 'Cierre'}
                  </span>
                  <span className="v2-slot-word">{activeBlueprint.end}</span>
                </div>
              </div>

              <div
                className="card-elevated"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
                    {activeBlueprint.fullDe}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {activeBlueprint.es}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#d1d5db', marginTop: '8px' }}>
                    {activeBlueprint.explanation}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => speakGerman(activeBlueprint.fullDe)}
                >
                  <Volume2 size={15} aria-hidden="true" />
                  <span>Escuchar</span>
                </button>
              </div>
            </div>

            {/* Interactive Live V2 Sandbox */}
            <div className="card">
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                Laboratorio Interactivo V2: Prueba la Inversión en Vivo
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                Cambia el inicio de la oración (<code>Ich</code> vs <code>Heute</code> / <code>Morgen</code>) y observa cómo el verbo conjugado permanece anclado en la <strong>Posición 2</strong>.
              </p>

              <div className="grid-3" style={{ marginBottom: '18px' }}>
                <div className="card-elevated">
                  <div className="v2-slot-label" style={{ marginBottom: '10px' }}>
                    1. Elige Posición 1
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {V2_INTERACTIVE_OPTIONS.starts.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        className={`token-chip ${v2StartId === st.id ? 'selected' : ''}`}
                        onClick={() => setV2StartId(st.id)}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="card-elevated">
                  <div className="v2-slot-label" style={{ marginBottom: '10px', color: '#fca5a5' }}>
                    2. Verbo (Siempre Posición 2)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {V2_INTERACTIVE_OPTIONS.verbs.map((vb) => (
                      <button
                        key={vb.id}
                        type="button"
                        className={`token-chip ${v2VerbId === vb.id ? 'selected' : ''}`}
                        onClick={() => setV2VerbId(vb.id)}
                      >
                        {vb.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="card-elevated">
                  <div className="v2-slot-label" style={{ marginBottom: '10px' }}>
                    3. Complemento
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {V2_INTERACTIVE_OPTIONS.extras.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        className={`token-chip ${v2ExtraId === ex.id ? 'selected' : ''}`}
                        onClick={() => setV2ExtraId(ex.id)}
                      >
                        {ex.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="feedback-box ok" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '1.12rem', fontWeight: 700, color: '#fff' }}>
                    <span style={{ color: '#d1d5db' }}>[P1: {liveV2.pos1}]</span>{' '}
                    <span style={{ color: 'var(--accent-red-bright)', textDecoration: 'underline' }}>
                      [P2: {liveV2.pos2}]
                    </span>{' '}
                    <span>{liveV2.middle}.</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', marginTop: '4px' }}>
                    {liveV2.isInverted
                      ? '✓ Inversión V2 correcta: al iniciar con un adverbio de tiempo, el sujeto «ich» pasa justo después del verbo en Posición 2.'
                      : '✓ Orden estándar V2 correcto: sujeto en Posición 1 y verbo conjugado en Posición 2.'}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => speakGerman(liveV2.full)}
                >
                  <Volume2 size={14} aria-hidden="true" />
                  <span>Escuchar</span>
                </button>
              </div>
            </div>

            <div className="card-elevated" style={{ borderLeft: '3px solid var(--accent-red)' }}>
              <strong style={{ fontSize: '0.9rem' }}>Nota de progresión A2+:</strong>{' '}
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                En el siguiente nivel se incorporan el <strong>Dativo</strong> (<code>der/das → dem</code>, <code>die → der</code>, <code>die (pl) → den + -n</code>), las <strong>preposiciones mixtas</strong> (<code>an, auf, hinter, in, neben, über, unter, vor, zwischen</code> con <em>Wo?</em> + Dativ / <em>Wohin?</em> + Akkusativ), las <strong>oraciones subordinadas</strong> con verbo al final (<code>weil, dass, wenn, als</code>) y los <strong>verbos reflexivos</strong>.
              </span>
            </div>
          </div>
        )}

        {/* SUBMODULE C: Reference Tables (sein/haben, Nominativ vs Akkusativ, kein vs nicht) */}
        {labTab === 'tables' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Table 1: sein, haben, lernen */}
            <div className="card">
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                1. Pronombres Personales y Verbos Auxiliares (sein y haben)
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                <code>Sie</code> (usted / ustedes) se escribe siempre con mayúscula inicial.
              </p>

              <div className="table-wrap" style={{ marginBottom: '18px' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Pronombre</th>
                      <th>Significado</th>
                      <th>sein (ser / estar)</th>
                      <th>haben (tener)</th>
                      <th>Regular: lernen (aprender)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CONJUGATION_TABLE.map((row) => (
                      <tr key={row.pronoun}>
                        <td>
                          <strong>{row.pronoun}</strong>
                        </td>
                        <td style={{ color: 'var(--text-secondary)' }}>{row.pronounEs}</td>
                        <td style={{ color: '#93c5fd', fontWeight: 700 }}>{row.sein}</td>
                        <td style={{ color: '#fca5a5', fontWeight: 700 }}>{row.haben}</td>
                        <td>{row.lernen}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid-3">
                {VOWEL_CHANGE_VERBS.map((vc) => (
                  <div key={vc.shift} className="card-elevated" style={{ padding: '14px' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: 'var(--accent-red-bright)',
                        marginBottom: '6px',
                      }}
                    >
                      Cambio vocálico (du / er, sie, es): {vc.shift}
                    </div>
                    <ul style={{ paddingLeft: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {vc.examples.map((ex) => (
                        <li key={ex}>{ex}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Table 2: Nominativ vs Akkusativ */}
            <div className="card">
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                2. Nominativ vs. Akkusativ (Regla de Cambio Único)
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                <strong>Nominativ</strong> (Wer? / Was?) es el sujeto. <strong>Akkusativ</strong> (Wen? / Was?) es el objeto directo. <strong>En Acusativo solo cambia el masculino</strong>.
              </p>

              <div className="table-wrap" style={{ marginBottom: '16px' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Género</th>
                      <th>Nominativ (Sujeto)</th>
                      <th>Akkusativ (Objeto Directo)</th>
                      <th>¿Cambia?</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CASE_COMPARISON.map((row) => (
                      <tr key={row.genderLabel} className={row.changed ? 'highlight-changed' : ''}>
                        <td>
                          {row.genderKey ? (
                            <span className={`badge gender-${row.genderKey}`}>
                              <span className={`dot dot-${row.genderKey}`} />
                              {row.genderLabel}
                            </span>
                          ) : (
                            <strong>{row.genderLabel}</strong>
                          )}
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                          {row.nominativ}
                        </td>
                        <td
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.85rem',
                            fontWeight: row.changed ? 700 : 400,
                            color: row.changed ? '#93c5fd' : '#e5e7eb',
                          }}
                        >
                          {row.akkusativ}
                        </td>
                        <td>
                          {row.changed ? (
                            <span className="badge gender-der">Sí: der → den</span>
                          ) : (
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                              No cambia
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Verbos frecuentes con Akkusativ:
                </span>
                {AKKUSATIV_VERBS.map((v) => (
                  <span key={v} className="badge" style={{ fontFamily: 'var(--font-mono)' }}>
                    {v}
                  </span>
                ))}
              </div>
            </div>

            {/* Table 3: Negation kein vs nicht */}
            <div className="grid-2">
              <div className="card" style={{ borderTop: '3px solid var(--der-blue)' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}
                >
                  Negación con <code style={{ color: '#93c5fd' }}>kein / keine / keinen</code>
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                  Niega <strong>sustantivos sin artículo o con artículo indefinido</strong>.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div className="card-elevated" style={{ padding: '12px 14px' }}>
                    <strong>Ich habe kein Auto.</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      (No tengo coche.)
                    </span>
                  </div>
                  <div className="card-elevated" style={{ padding: '12px 14px' }}>
                    <strong>Ich trinke keine Milch.</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      (No bebo leche.)
                    </span>
                  </div>
                </div>
              </div>

              <div className="card" style={{ borderTop: '3px solid var(--accent-red)' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}
                >
                  Negación con <code style={{ color: '#fca5a5' }}>nicht</code>
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                  Niega <strong>verbos, adjetivos, adverbios o sustantivos con artículo definido/posesivo</strong>.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div className="card-elevated" style={{ padding: '12px 14px' }}>
                    <strong>Ich schlafe nicht.</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      (Verbo: No duermo.)
                    </span>
                  </div>
                  <div className="card-elevated" style={{ padding: '12px 14px' }}>
                    <strong>Das ist nicht teuer.</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      (Adjetivo: No es caro.)
                    </span>
                  </div>
                  <div className="card-elevated" style={{ padding: '12px 14px' }}>
                    <strong>Das ist nicht mein Buch.</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      (Posesivo: No es mi libro.)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
