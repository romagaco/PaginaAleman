import { useState } from 'react';
import { Award, BookOpen, Calendar, Compass, Headphones, MessageSquare, PenTool } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';
import {
  CERTIFYING_INSTITUTIONS,
  COMMUNICATIVE_SKILLS,
  DAILY_ROUTINE,
  ECOSYSTEM_RESOURCES,
  MCER_LEVELS,
  METHODOLOGY_PRINCIPLES,
  ROADMAP_90_DAYS,
  type CommunicativeSkill,
  type McerLevel,
} from '../data/mcerData';

interface McerSectionProps {
  lang: UILang;
}

export function McerSection({ lang }: McerSectionProps) {
  const s = UI_COPY[lang].sections;
  const [activeLevel, setActiveLevel] = useState<McerLevel['id']>('A1');
  const [activeSkill, setActiveSkill] = useState<CommunicativeSkill['id']>('hoeren');
  const [activeSubPanel, setActiveSubPanel] = useState<'method' | 'roadmap' | 'resources'>('roadmap');

  const currentLevel = MCER_LEVELS.find((l) => l.id === activeLevel) || MCER_LEVELS[1];
  const currentSkill = COMMUNICATIVE_SKILLS.find((sk) => sk.id === activeSkill) || COMMUNICATIVE_SKILLS[0];

  const skillIcon = (id: CommunicativeSkill['id']) => {
    switch (id) {
      case 'hoeren':
        return <Headphones size={16} aria-hidden="true" />;
      case 'lesen':
        return <BookOpen size={16} aria-hidden="true" />;
      case 'schreiben':
        return <PenTool size={16} aria-hidden="true" />;
      case 'sprechen':
        return <MessageSquare size={16} aria-hidden="true" />;
    }
  };

  return (
    <section id="mcer" className="section section-obsidian">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Award size={14} aria-hidden="true" />
            <span>{s.mcerEyebrow}</span>
          </div>
          <h2 className="section-title">{s.mcerTitle}</h2>
          <p className="section-desc">{s.mcerDesc}</p>
        </div>

        {/* Certifying Institutions */}
        <div className="cert-strip" aria-label="Instituciones certificadoras oficiales">
          {CERTIFYING_INSTITUTIONS.map((inst) => (
            <span key={inst.name} className="badge" title={inst.note}>
              <strong>{inst.name}</strong>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>· {inst.note}</span>
            </span>
          ))}
        </div>

        {/* Interactive Level Tabs A0 - C2 */}
        <div className="tabs-row" role="tablist" aria-label="Niveles MCER de A0 a C2">
          {MCER_LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              role="tab"
              aria-selected={activeLevel === lvl.id}
              className={`tab-btn ${activeLevel === lvl.id ? 'active' : ''}`}
              onClick={() => setActiveLevel(lvl.id)}
            >
              <span
                className="dot"
                style={{ backgroundColor: lvl.accentColor, boxShadow: `0 0 8px ${lvl.accentColor}` }}
              />
              <span>{lvl.id}</span>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 400, fontSize: '0.8rem' }}>
                {lvl.spanishLabel}
              </span>
            </button>
          ))}
        </div>

        <div className="card" style={{ marginBottom: '36px' }}>
          <div className="level-detail-grid">
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                <span className="badge" style={{ borderColor: currentLevel.accentColor }}>
                  Nivel {currentLevel.id} · {currentLevel.officialName}
                </span>
                <span className="badge">{currentLevel.block}</span>
                <span className="badge" style={{ color: 'var(--text-secondary)' }}>
                  {currentLevel.blockDe}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  marginBottom: '10px',
                }}
              >
                {currentLevel.id} — {currentLevel.officialName} ({currentLevel.spanishLabel})
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '18px' }}>
                {currentLevel.competence}
              </p>
              <div
                className="card-elevated"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '12px 18px' }}
              >
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Vocabulario estimado:
                </span>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#fff' }}>
                  {currentLevel.vocabEstimate}
                </strong>
              </div>
            </div>

            <div className="card-elevated">
              <div
                style={{
                  fontSize: '0.78rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'var(--accent-red-bright)',
                  fontWeight: 700,
                  marginBottom: '8px',
                }}
              >
                Progresión Temática (Wortschatzprogression)
              </div>
              <div className="topic-chips">
                {currentLevel.topics.map((topic) => (
                  <span key={topic} className="topic-chip">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Communicative Skills Interactive Tabs */}
        <div style={{ marginBottom: '40px' }}>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              fontWeight: 700,
              marginBottom: '16px',
            }}
          >
            Las 4 Destrezas Comunicativas (Die vier Fertigkeiten)
          </h3>

          <div className="tabs-row" role="tablist" aria-label="Las 4 destrezas comunicativas">
            {COMMUNICATIVE_SKILLS.map((sk) => (
              <button
                key={sk.id}
                type="button"
                role="tab"
                aria-selected={activeSkill === sk.id}
                className={`tab-btn ${activeSkill === sk.id ? 'active' : ''}`}
                onClick={() => setActiveSkill(sk.id)}
              >
                {skillIcon(sk.id)}
                <span>{sk.shortDe}</span>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>· {sk.titleEs}</span>
              </button>
            ))}
          </div>

          <div className="card">
            <div style={{ marginBottom: '18px' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                {currentSkill.titleDe}{' '}
                <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                  — {currentSkill.titleEs}
                </span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{currentSkill.summary}</p>
            </div>

            <div className="grid-3">
              {currentSkill.subtypes.map((sub) => (
                <div key={sub.term} className="card-elevated">
                  <div
                    style={{
                      fontWeight: 700,
                      color: '#fff',
                      marginBottom: '6px',
                      fontSize: '0.95rem',
                    }}
                  >
                    {sub.term}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.55 }}>
                    {sub.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scientific Methodology / 90-Day Plan / Recommended Ecosystem */}
        <div className="tabs-row" role="tablist" aria-label="Plan de 90 días y metodología">
          <button
            type="button"
            className={`tab-btn ${activeSubPanel === 'roadmap' ? 'active' : ''}`}
            onClick={() => setActiveSubPanel('roadmap')}
          >
            <Calendar size={15} aria-hidden="true" />
            <span>Plan de Acción 90 Días (A0 → A1)</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeSubPanel === 'method' ? 'active' : ''}`}
            onClick={() => setActiveSubPanel('method')}
          >
            <Compass size={15} aria-hidden="true" />
            <span>6 Reglas Pedagógicas Científicas</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeSubPanel === 'resources' ? 'active' : ''}`}
            onClick={() => setActiveSubPanel('resources')}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>Ecosistema de Recursos</span>
          </button>
        </div>

        {activeSubPanel === 'roadmap' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card">
              <div
                style={{
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--accent-red-bright)',
                  fontWeight: 700,
                  marginBottom: '12px',
                }}
              >
                Rutina Diaria Recomendada (35 – 45 minutos)
              </div>
              <div className="grid-4">
                {DAILY_ROUTINE.map((step) => (
                  <div key={step.task} className="card-elevated">
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.84rem',
                        color: 'var(--accent-red-bright)',
                        fontWeight: 600,
                        marginBottom: '4px',
                      }}
                    >
                      {step.time}
                    </div>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{step.task}</div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid-3">
              {ROADMAP_90_DAYS.map((rm) => (
                <div key={rm.phase} className="card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '10px',
                    }}
                  >
                    <span className="badge" style={{ borderColor: 'var(--accent-red)' }}>
                      {rm.phase} · {rm.days}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {rm.levelSpan}
                    </span>
                  </div>
                  <ul
                    style={{
                      paddingLeft: '18px',
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    {rm.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSubPanel === 'method' && (
          <div className="grid-3">
            {METHODOLOGY_PRINCIPLES.map((p) => (
              <div key={p.number} className="card">
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--accent-red-bright)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}
                >
                  Principio {p.number}
                </div>
                <h4 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: '8px' }}>{p.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeSubPanel === 'resources' && (
          <div className="grid-3">
            {ECOSYSTEM_RESOURCES.map((cat) => (
              <div key={cat.title} className="card">
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    marginBottom: '14px',
                  }}
                >
                  {cat.title}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {cat.items.map((item) => (
                    <div key={item.name} className="card-elevated" style={{ padding: '14px' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '4px' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {item.detail}
                      </div>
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
