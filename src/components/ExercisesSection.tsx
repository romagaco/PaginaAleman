import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';
import {
  EX1_ITEMS,
  EX2_ITEMS,
  EX3_ITEMS,
  EX4_ITEMS,
  EX5_ITEMS,
  EX6_EMAIL,
  EX6_ITEMS,
  EX7_MODEL_ANSWER,
  EX7_PROMPT,
} from '../data/exercisesData';
import type { ExerciseProgressMap } from '../utils/storage';

interface ExercisesSectionProps {
  lang: UILang;
  progress: ExerciseProgressMap;
  onUpdateProgress: (updater: (prev: ExerciseProgressMap) => ExerciseProgressMap) => void;
  onResetAll: () => void;
}

function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function buildSentenceFromTokens(tokens: string[]): string {
  if (tokens.length === 0) return '';
  let joined = tokens.join(' ').replace(/\s+([?.!])/g, '$1');
  if (!/[?.!]$/.test(joined)) {
    joined += '.';
  }
  return joined;
}

export function ExercisesSection({
  lang,
  progress,
  onUpdateProgress,
  onResetAll,
}: ExercisesSectionProps) {
  const s = UI_COPY[lang].sections;
  const c = UI_COPY[lang].common;

  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [solutionMap, setSolutionMap] = useState<Record<string, boolean>>({});

  const completedCount = ['ex1', 'ex2', 'ex3', 'ex4', 'ex5', 'ex6', 'ex7'].filter(
    (k) => progress.completed[k],
  ).length;
  const progressPct = Math.round((completedCount / 7) * 100);

  const toggleSolution = (exKey: string) => {
    setSolutionMap((prev) => ({ ...prev, [exKey]: !prev[exKey] }));
  };

  // Validators
  const checkEx1 = () => {
    setCheckedMap((prev) => ({ ...prev, ex1: true }));
    const allCorrect = EX1_ITEMS.every((item) => {
      const val = normalizeText(progress.ex1[item.id] || '');
      return item.accepted.map(normalizeText).includes(val);
    });
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex1: allCorrect },
    }));
  };

  const checkEx2 = () => {
    setCheckedMap((prev) => ({ ...prev, ex2: true }));
    const allCorrect = EX2_ITEMS.every((item) => progress.ex2[item.id] === item.expected);
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex2: allCorrect },
    }));
  };

  const checkEx3 = () => {
    setCheckedMap((prev) => ({ ...prev, ex3: true }));
    const allCorrect = EX3_ITEMS.every((item) => {
      const built = buildSentenceFromTokens(progress.ex3[item.id] || []);
      return normalizeText(built) === normalizeText(item.expectedSentence);
    });
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex3: allCorrect },
    }));
  };

  const checkEx4 = () => {
    setCheckedMap((prev) => ({ ...prev, ex4: true }));
    const allCorrect = EX4_ITEMS.every((item) => progress.ex4[item.id] === item.expected);
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex4: allCorrect },
    }));
  };

  const checkEx5 = () => {
    setCheckedMap((prev) => ({ ...prev, ex5: true }));
    const allCorrect = EX5_ITEMS.every((item) => {
      const ans = progress.ex5[item.id] || { pos2: '', end: '' };
      return (
        normalizeText(ans.pos2) === normalizeText(item.expectedPos2) &&
        normalizeText(ans.end) === normalizeText(item.expectedEnd)
      );
    });
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex5: allCorrect },
    }));
  };

  const checkEx6 = () => {
    setCheckedMap((prev) => ({ ...prev, ex6: true }));
    const allCorrect = EX6_ITEMS.every((item) => {
      const norm = normalizeText(progress.ex6[item.id] || '');
      return item.requiredKeywords.every((group) =>
        group.some((kw) => norm.includes(normalizeText(kw))),
      );
    });
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex6: allCorrect },
    }));
  };

  // Exercise 7 rubric
  const ex7Text = progress.ex7 || '';
  const ex7Norm = normalizeText(ex7Text);
  const ex7Words = ex7Text.trim() ? ex7Text.trim().split(/\s+/).length : 0;
  const ex7Criteria = [
    {
      label: 'Saludo y despedida (Hallo / Lieber / Liebe + Grüße / Tschüss)',
      pass:
        /(hallo|lieber|liebe|hi)/.test(ex7Norm) &&
        /(grusse|gruesse|tschuess|tschuss|bis bald|dein|deine)/.test(ex7Norm),
    },
    {
      label: 'Menciona cumpleaños o fiesta (Geburtstag / Party / Feier)',
      pass: /(geburtstag|party|feier)/.test(ex7Norm),
    },
    {
      label: 'Día y hora: próximo sábado a las 19:00 h (Samstag + 19)',
      pass: /samstag/.test(ex7Norm) && /(19|neunzehn)/.test(ex7Norm),
    },
    {
      label: 'Indica dónde es (zu Hause / bei mir / in / Straße / Garten / Café)',
      pass: /(zu hause|zuhause|bei mir|strasse|straße|garten|cafe|wohnung|in der|im )/.test(ex7Norm),
    },
    {
      label: 'Pide traer algo de beber (trinken / Getränke / mitbringen / bring)',
      pass: /(trinken|getrank|getraenk|mitbringen|bring|cola|wasser|bier|wein|saft)/.test(ex7Norm),
    },
    {
      label: 'Extensión objetivo (25–50 palabras, ideal 30–40)',
      pass: ex7Words >= 25 && ex7Words <= 55,
    },
  ];

  const checkEx7 = () => {
    setCheckedMap((prev) => ({ ...prev, ex7: true }));
    const passedCount = ex7Criteria.filter((cr) => cr.pass).length;
    onUpdateProgress((prev) => ({
      ...prev,
      completed: { ...prev.completed, ex7: passedCount >= 5 },
    }));
  };

  return (
    <section id="ejercicios" className="section section-obsidian">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <ClipboardCheck size={14} aria-hidden="true" />
            <span>{s.exercisesEyebrow}</span>
          </div>
          <h2 className="section-title">{s.exercisesTitle}</h2>
          <p className="section-desc">{s.exercisesDesc}</p>
        </div>

        {/* Global localStorage Progress Banner */}
        <div className="progress-banner">
          <div style={{ flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                {c.progress}: {completedCount} / 7 ejercicios completados ({progressPct}%)
              </strong>
              <span className="badge">Guardado automático en localStorage</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setCheckedMap({});
              setSolutionMap({});
              onResetAll();
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reiniciar progreso</span>
          </button>
        </div>

        {/* EJERCICIO 1 */}
        <article className={`exercise-card ${progress.completed.ex1 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 1: Lectura y Pronunciación (Nivel A0)
            </h3>
            {progress.completed.ex1 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Escribe cómo se pronuncian aproximadamente estas palabras usando las 8 reglas de oro:
          </p>

          <div className="grid-3" style={{ marginBottom: '16px' }}>
            {EX1_ITEMS.map((item) => {
              const val = progress.ex1[item.id] || '';
              const isChecked = checkedMap.ex1;
              const isValid =
                isChecked && item.accepted.map(normalizeText).includes(normalizeText(val));
              return (
                <div key={item.id} className="card-elevated" style={{ padding: '14px' }}>
                  <label
                    htmlFor={`ex1-${item.id}`}
                    style={{ display: 'block', fontWeight: 700, marginBottom: '8px' }}
                  >
                    {item.id}. <em>{item.word}</em> →
                  </label>
                  <input
                    id={`ex1-${item.id}`}
                    type="text"
                    className={`input-field ${isChecked ? (isValid ? 'valid' : 'invalid') : ''}`}
                    placeholder="Ej. tsvai"
                    value={val}
                    onChange={(e) =>
                      onUpdateProgress((prev) => ({
                        ...prev,
                        ex1: { ...prev.ex1, [item.id]: e.target.value },
                      }))
                    }
                  />
                  {isChecked && (
                    <div
                      style={{
                        fontSize: '0.78rem',
                        marginTop: '6px',
                        color: isValid ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      {isValid ? `✓ ${item.expected}` : `✗ Esperado: ${item.expected} (${item.ruleHint})`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx1}>
              {c.check}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex1')}
            >
              {solutionMap.ex1 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex1 ? c.hideSolution : c.showSolution}</span>
            </button>
          </div>
          {solutionMap.ex1 && (
            <div className="feedback-box">
              <strong>Solucionario:</strong> 1. <em>tsvai</em> | 2. <em>shúle</em> | 3. <em>shtráse</em> | 4. <em>doich</em> | 5. <em>fia</em> | 6. <em>fil</em>.
            </div>
          )}
        </article>

        {/* EJERCICIO 2 */}
        <article className={`exercise-card ${progress.completed.ex2 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 2: Código de Colores y Artículos (der / die / das)
            </h3>
            {progress.completed.ex2 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Completa con el artículo definido correcto aplicando las reglas rápidas de género:
          </p>

          <div className="grid-3" style={{ marginBottom: '16px' }}>
            {EX2_ITEMS.map((item) => {
              const selected = progress.ex2[item.id];
              const isChecked = checkedMap.ex2;
              const isValid = selected === item.expected;
              return (
                <div key={item.id} className="card-elevated" style={{ padding: '14px' }}>
                  <div style={{ fontWeight: 700, marginBottom: '4px' }}>
                    {item.id}. ____ {item.noun}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    ({item.clue})
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {(['der', 'die', 'das'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`badge gender-${opt}`}
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          padding: '7px 0',
                          outline: selected === opt ? '2px solid #ffffff' : 'none',
                        }}
                        onClick={() =>
                          onUpdateProgress((prev) => ({
                            ...prev,
                            ex2: { ...prev.ex2, [item.id]: opt },
                          }))
                        }
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {isChecked && (
                    <div
                      style={{
                        fontSize: '0.78rem',
                        marginTop: '8px',
                        color: isValid ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      {isValid ? `✓ ${item.expected} ${item.noun}` : `✗ Correcto: ${item.expected} ${item.noun}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx2}>
              {c.check}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex2')}
            >
              {solutionMap.ex2 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex2 ? c.hideSolution : c.showSolution}</span>
            </button>
          </div>
          {solutionMap.ex2 && (
            <div className="feedback-box">
              <strong>Solucionario:</strong> 1. <em>die</em> | 2. <em>das</em> | 3. <em>der</em> | 4. <em>die</em> | 5. <em>die</em> | 6. <em>das</em>.
            </div>
          )}
        </article>

        {/* EJERCICIO 3 */}
        <article className={`exercise-card ${progress.completed.ex3 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 3: Posición del Verbo (Regla V2) y Preguntas
            </h3>
            {progress.completed.ex3 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Haz clic en las fichas en orden para construir oraciones alemanas correctas:
          </p>

          <div className="grid-2" style={{ marginBottom: '16px' }}>
            {EX3_ITEMS.map((item) => {
              const selectedTokens = progress.ex3[item.id] || [];
              const built = buildSentenceFromTokens(selectedTokens);
              const isChecked = checkedMap.ex3;
              const isValid =
                isChecked && normalizeText(built) === normalizeText(item.expectedSentence);

              return (
                <div key={item.id} className="card-elevated">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '8px',
                    }}
                  >
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {item.id}. {item.guideLabel}
                    </span>
                    <button
                      type="button"
                      className="badge"
                      onClick={() =>
                        onUpdateProgress((prev) => ({
                          ...prev,
                          ex3: { ...prev.ex3, [item.id]: [] },
                        }))
                      }
                    >
                      Limpiar
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                    {item.promptTokens.map((tok, idx) => {
                      const alreadyUsed = selectedTokens.includes(tok);
                      return (
                        <button
                          key={`${tok}-${idx}`}
                          type="button"
                          className={`token-chip ${alreadyUsed ? 'selected' : ''}`}
                          disabled={alreadyUsed}
                          style={{ opacity: alreadyUsed ? 0.4 : 1 }}
                          onClick={() =>
                            onUpdateProgress((prev) => ({
                              ...prev,
                              ex3: {
                                ...prev.ex3,
                                [item.id]: [...(prev.ex3[item.id] || []), tok],
                              },
                            }))
                          }
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className={`input-field ${isChecked ? (isValid ? 'valid' : 'invalid') : ''}`}
                    style={{ minHeight: '42px', display: 'flex', alignItems: 'center' }}
                  >
                    {built || (
                      <span style={{ color: 'var(--text-muted)' }}>
                        Selecciona las palabras en orden...
                      </span>
                    )}
                  </div>

                  {isChecked && (
                    <div
                      style={{
                        fontSize: '0.78rem',
                        marginTop: '6px',
                        color: isValid ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      {isValid ? '✓ ¡Orden correcto!' : `✗ Solución: ${item.expectedSentence}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx3}>
              {c.check}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex3')}
            >
              {solutionMap.ex3 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex3 ? c.hideSolution : c.showSolution}</span>
            </button>
          </div>
          {solutionMap.ex3 && (
            <div className="feedback-box">
              <strong>Solucionario:</strong> 1. <em>Ich lerne heute Deutsch.</em> | 2. <em>Heute lerne ich Deutsch.</em> | 3. <em>Woher kommst du?</em> | 4. <em>Kommst du aus Guatemala?</em>
            </div>
          )}
        </article>

        {/* EJERCICIO 4 */}
        <article className={`exercise-card ${progress.completed.ex4 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 4: Acusativo (der → den, ein → einen) y Negación (kein vs. nicht)
            </h3>
            {progress.completed.ex4 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Elige la opción correcta para cada frase:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
            {EX4_ITEMS.map((item) => {
              const selected = progress.ex4[item.id];
              const isChecked = checkedMap.ex4;
              const isValid = selected === item.expected;
              return (
                <div key={item.id} className="card-elevated" style={{ padding: '14px 16px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>
                      {item.id}. {item.before}
                    </span>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      {item.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`token-chip ${selected === opt ? 'selected' : ''}`}
                          style={{ padding: '5px 12px', fontSize: '0.86rem' }}
                          onClick={() =>
                            onUpdateProgress((prev) => ({
                              ...prev,
                              ex4: { ...prev.ex4, [item.id]: opt },
                            }))
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <span style={{ fontWeight: 600 }}>{item.after}</span>
                  </div>
                  {isChecked && (
                    <div
                      style={{
                        fontSize: '0.8rem',
                        marginTop: '8px',
                        color: isValid ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      {isValid ? '✓ Correcto. ' : `✗ Esperado: "${item.expected}". `}
                      <span style={{ color: 'var(--text-secondary)' }}>{item.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx4}>
              {c.check}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex4')}
            >
              {solutionMap.ex4 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex4 ? c.hideSolution : c.showSolution}</span>
            </button>
          </div>
          {solutionMap.ex4 && (
            <div className="feedback-box">
              <strong>Solucionario:</strong> 1. <em>einen</em> | 2. <em>ein</em> | 3. <em>kein</em> | 4. <em>nicht</em> | 5. <em>den</em>.
            </div>
          )}
        </article>

        {/* EJERCICIO 5 */}
        <article className={`exercise-card ${progress.completed.ex5 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 5: Verbos Modales y Separables (Satzklammer)
            </h3>
            {progress.completed.ex5 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Completa las frases colocando el verbo conjugado en Posición 2 y el cierre al final:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
            {EX5_ITEMS.map((item) => {
              const ans = progress.ex5[item.id] || { pos2: '', end: '' };
              const isChecked = checkedMap.ex5;
              const okPos2 = normalizeText(ans.pos2) === normalizeText(item.expectedPos2);
              const okEnd = normalizeText(ans.end) === normalizeText(item.expectedEnd);

              return (
                <div key={item.id} className="card-elevated" style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-red-bright)', marginBottom: '8px', fontWeight: 600 }}>
                    {item.id}. {item.hint}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                    <strong>{item.part1}</strong>
                    <input
                      type="text"
                      aria-label={`Ejercicio 5 ítem ${item.id} Posición 2`}
                      className={`input-field ${isChecked ? (okPos2 ? 'valid' : 'invalid') : ''}`}
                      style={{ width: '130px' }}
                      placeholder="Posición 2"
                      value={ans.pos2}
                      onChange={(e) =>
                        onUpdateProgress((prev) => ({
                          ...prev,
                          ex5: {
                            ...prev.ex5,
                            [item.id]: { ...ans, pos2: e.target.value },
                          },
                        }))
                      }
                    />
                    <span>{item.part2}</span>
                    <input
                      type="text"
                      aria-label={`Ejercicio 5 ítem ${item.id} Final`}
                      className={`input-field ${isChecked ? (okEnd ? 'valid' : 'invalid') : ''}`}
                      style={{ width: '130px' }}
                      placeholder="Final"
                      value={ans.end}
                      onChange={(e) =>
                        onUpdateProgress((prev) => ({
                          ...prev,
                          ex5: {
                            ...prev.ex5,
                            [item.id]: { ...ans, end: e.target.value },
                          },
                        }))
                      }
                    />
                    <strong>{item.part3}</strong>
                  </div>
                  {isChecked && (
                    <div
                      style={{
                        fontSize: '0.78rem',
                        marginTop: '8px',
                        color: okPos2 && okEnd ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      {okPos2 && okEnd
                        ? `✓ ${item.expectedPos2} ... ${item.expectedEnd}`
                        : `✗ Esperado: ${item.expectedPos2} ... ${item.expectedEnd}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx5}>
              {c.check}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex5')}
            >
              {solutionMap.ex5 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex5 ? c.hideSolution : c.showSolution}</span>
            </button>
          </div>
          {solutionMap.ex5 && (
            <div className="feedback-box">
              <strong>Solucionario:</strong> 1. <em>kann ... sprechen</em> | 2. <em>steht ... auf</em> | 3. <em>möchten ... bezahlen</em>.
            </div>
          )}
        </article>

        {/* EJERCICIO 6 */}
        <article className={`exercise-card ${progress.completed.ex6 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 6: Comprensión Lectora Modelo A1 (Leseverstehen)
            </h3>
            {progress.completed.ex6 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>

          <blockquote
            className="card-elevated"
            style={{
              borderLeft: '3px solid var(--der-blue)',
              fontStyle: 'italic',
              marginBottom: '18px',
              lineHeight: 1.7,
              color: '#e5e7eb',
            }}
          >
            {EX6_EMAIL}
          </blockquote>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
            {EX6_ITEMS.map((item) => {
              const val = progress.ex6[item.id] || '';
              const isChecked = checkedMap.ex6;
              const isValid =
                isChecked &&
                item.requiredKeywords.every((group) =>
                  group.some((kw) => normalizeText(val).includes(normalizeText(kw))),
                );

              return (
                <div key={item.id} className="card-elevated" style={{ padding: '14px' }}>
                  <label
                    htmlFor={`ex6-${item.id}`}
                    style={{ display: 'block', fontWeight: 700, marginBottom: '8px' }}
                  >
                    {item.id}. <em>{item.question}</em>
                  </label>
                  <input
                    id={`ex6-${item.id}`}
                    type="text"
                    className={`input-field ${isChecked ? (isValid ? 'valid' : 'invalid') : ''}`}
                    placeholder="Responde en alemán..."
                    value={val}
                    onChange={(e) =>
                      onUpdateProgress((prev) => ({
                        ...prev,
                        ex6: { ...prev.ex6, [item.id]: e.target.value },
                      }))
                    }
                  />
                  {isChecked && (
                    <div
                      style={{
                        fontSize: '0.78rem',
                        marginTop: '6px',
                        color: isValid ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      {isValid
                        ? `✓ ¡Bien! Respuesta modelo: ${item.modelAnswer}`
                        : `✗ Respuesta modelo: ${item.modelAnswer}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx6}>
              {c.check}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex6')}
            >
              {solutionMap.ex6 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex6 ? c.hideSolution : c.showSolution}</span>
            </button>
          </div>
          {solutionMap.ex6 && (
            <div className="feedback-box">
              <strong>Solucionario:</strong> 1. <em>Er wohnt in München.</em> | 2. <em>Er fährt mit der U-Bahn.</em> | 3. <em>Der Deutschkurs beginnt um 9:00 Uhr.</em>
            </div>
          )}
        </article>

        {/* EJERCICIO 7 */}
        <article className={`exercise-card ${progress.completed.ex7 ? 'is-complete' : ''}`}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
              Ejercicio 7: Producción Escrita Guiada (Schriftlicher Ausdruck)
            </h3>
            {progress.completed.ex7 && (
              <span className="badge gender-das">
                <CheckCircle2 size={14} /> {c.completed}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            {EX7_PROMPT}
          </p>

          <div style={{ marginBottom: '12px' }}>
            <textarea
              rows={4}
              aria-label="Redacta tu invitación de cumpleaños en alemán"
              className="input-field"
              placeholder="Lieber / Liebe ..., am nächsten Samstag habe ich Geburtstag! ..."
              value={ex7Text}
              onChange={(e) =>
                onUpdateProgress((prev) => ({
                  ...prev,
                  ex7: e.target.value,
                }))
              }
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                marginTop: '6px',
              }}
            >
              <span>Contador de palabras: <strong>{ex7Words}</strong> (meta: 30–40 palabras)</span>
              <span style={{ color: ex7Words >= 30 && ex7Words <= 40 ? '#6ee7b7' : undefined }}>
                {ex7Words >= 30 && ex7Words <= 40 ? '✓ Longitud ideal' : ''}
              </span>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: '16px', gap: '8px' }}>
            {ex7Criteria.map((cr) => (
              <div
                key={cr.label}
                className="badge"
                style={{
                  justifyContent: 'flex-start',
                  padding: '8px 12px',
                  borderColor: cr.pass ? 'var(--das-border)' : undefined,
                  color: cr.pass ? '#6ee7b7' : 'var(--text-secondary)',
                }}
              >
                <span>{cr.pass ? '✓' : '○'}</span>
                <span>{cr.label}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={checkEx7}>
              Validar borrador
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleSolution('ex7')}
            >
              {solutionMap.ex7 ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{solutionMap.ex7 ? 'Ocultar modelo' : 'Ver solución modelo'}</span>
            </button>
          </div>

          {checkedMap.ex7 && (
            <div className={`feedback-box ${progress.completed.ex7 ? 'ok' : 'err'}`}>
              {progress.completed.ex7
                ? '✓ ¡Excelente redacción A1! Cumples los puntos esenciales de la invitación.'
                : 'Revisa los criterios pendientes arriba (saludo/despedida, Geburtstag/Party, Samstag + 19:00, lugar y bebida).'}
            </div>
          )}

          {solutionMap.ex7 && (
            <div className="feedback-box">
              <strong>Solución Modelo:</strong> <em>{EX7_MODEL_ANSWER}</em>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
