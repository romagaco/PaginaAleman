import { useState } from 'react';
import { Globe, Menu, Sparkles, X } from 'lucide-react';
import { UI_COPY, type UILang } from '../data/i18n';

interface NavbarProps {
  lang: UILang;
  onToggleLang: () => void;
  onOpenTutor: () => void;
}

export function Navbar({ lang, onToggleLang, onOpenTutor }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  const links = [
    { href: '#empezar', label: t.start },
    { href: '#mcer', label: t.mcer },
    { href: '#gramatica', label: t.grammar },
    { href: '#lecciones', label: t.lessons },
    { href: '#ejercicios', label: t.exercises },
  ];

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand-logo" aria-label="linguaVela Inicio">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M4 25L12.5 7H17L10.5 20.5L18.5 7H23L14.5 25H10.5L16 13.5L8.5 25H4Z"
                fill="#E52D27"
              />
              <circle cx="25.5" cy="22.5" r="2.5" fill="#FF3B30" />
            </svg>
            <span>
              lingua<span className="brand-accent">Vela</span>
            </span>
          </a>

          <nav aria-label="Navegación principal">
            <ul className="nav-links">
              {links.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-pill nav-pill-tutor"
              onClick={onOpenTutor}
            >
              <Sparkles size={14} className="spark-icon" aria-hidden="true" />
              <span>{t.tutor}</span>
            </button>
            <button
              type="button"
              className="nav-pill"
              onClick={onToggleLang}
              aria-label="Cambiar idioma interfaz ES / DE"
              title="Alternar interfaz ES / DE"
            >
              <Globe size={14} aria-hidden="true" />
              <span>{lang === 'es' ? 'ES / DE' : 'DE / ES'}</span>
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-drawer-actions">
          <button
            type="button"
            className="nav-pill nav-pill-tutor"
            onClick={() => {
              setMenuOpen(false);
              onOpenTutor();
            }}
          >
            <Sparkles size={14} className="spark-icon" aria-hidden="true" />
            <span>{t.tutor}</span>
          </button>
          <button
            type="button"
            className="nav-pill"
            onClick={() => {
              onToggleLang();
              setMenuOpen(false);
            }}
          >
            <Globe size={14} aria-hidden="true" />
            <span>{lang === 'es' ? 'ES / DE' : 'DE / ES'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
