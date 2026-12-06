export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div>
            <div className="brand-logo" style={{ marginBottom: '6px' }}>
              <span>
                lingua<span className="brand-accent">Vela</span> · Deutsch
              </span>
            </div>
            <p style={{ maxWidth: '480px', fontSize: '0.84rem' }}>
              Módulo interactivo de Alemán (A0–C2) bajo el Marco Común Europeo de Referencia (MCER / GER). 100% estático en el navegador y listo para GitHub Pages.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.86rem' }}>
            <a href="#empezar" className="nav-link">
              Fonética A0
            </a>
            <a href="#mcer" className="nav-link">
              Marco MCER
            </a>
            <a href="#gramatica" className="nav-link">
              Gramática
            </a>
            <a href="#lecciones" className="nav-link">
              Lecciones
            </a>
            <a href="#ejercicios" className="nav-link">
              Ejercicios
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
