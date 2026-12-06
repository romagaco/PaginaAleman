import { ArrowRight } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';
import { HeroEmblem3D } from './HeroEmblem3D';

interface HeroSectionProps {
  lang: UILang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const h = UI_COPY[lang].hero;

  const metrics = [
    { label: h.metrics.levelsLabel, value: h.metrics.levelsValue },
    { label: h.metrics.vocabLabel, value: h.metrics.vocabValue },
    { label: h.metrics.planLabel, value: h.metrics.planValue },
    { label: h.metrics.skillsLabel, value: h.metrics.skillsValue },
  ];

  return (
    <section id="top" className="hero" aria-label="Presentación principal">
      <div className="hero-ambient" aria-hidden="true">
        <div className="ambient-orb ambient-orb-cobalt" />
        <div className="ambient-orb ambient-orb-crimson" />
        <div className="ambient-orb ambient-orb-violet" />
        <div className="ambient-orb ambient-orb-amber" />
      </div>

      <div className="container hero-main">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span>{h.titleLine1}</span>
            <span>{h.titleLine2}</span>
          </h1>
          <p className="hero-subtitle">
            {h.subtitleBeforeBrand}
            <span className="brand-inline">linguaVela</span>
            {h.subtitleAfterBrand}
          </p>
          <div className="hero-cta-group">
            <a href="#empezar" className="btn btn-primary">
              <span>{h.ctaPrimary}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#mcer" className="btn btn-secondary">
              {h.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroEmblem3D />
        </div>
      </div>

      <div className="metrics-bar">
        <div className="container">
          <div className="metrics-grid">
            {metrics.map((m) => (
              <div key={m.label} className="metric-item">
                <div className="metric-label">{m.label}</div>
                <div className="metric-value">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
