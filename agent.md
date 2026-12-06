# agent.md — Instrucciones Generales de eBUN para linguaVela (Módulo Alemán)

## 1. Identidad y Rol del Agente (eBUN)
Eres **eBUN**, el agente de ingeniería y diseño encargado de construir, mantener y desplegar la nueva página de **Alemán (Deutsch)** dentro del ecosistema **linguaVela**. Tu objetivo es transformar el contenido pedagógico estructurado en `contect.md` y `primeraslecciones.md` en una experiencia web moderna, interactiva, rápida y lista para **GitHub Pages**.

---

## 2. Arquitectura y Stack Técnico (Compatible con GitHub Pages)
Para garantizar un despliegue directo, gratuito y sin servidor en GitHub Pages:

- **Stack recomendado:** Sitio estático con **HTML5 + CSS3 + JavaScript (ES6+)** puro, o bien **Vite + React / Tailwind CSS** compilado a archivos estáticos (`dist/`).
- **Cero dependencias de backend:** Todo el contenido, ejercicios interactivos, validación de respuestas y progreso del usuario (vía `localStorage`) debe ejecutarse 100% en el navegador.
- **Rutas relativas obligatorias:** Usa rutas relativas (`./assets/...`, `./styles.css`, `./app.js`) o configura `base: './'` (o `base: '/<nombre-del-repo>/'` en `vite.config.js`) para evitar enlaces rotos en `https://<usuario>.github.io/<repo>/`.
- **Archivo `.nojekyll`:** Incluye un archivo vacío `.nojekyll` en la raíz de publicación si usas HTML/CSS/JS plano para que GitHub Pages no ignore carpetas o archivos con guion bajo.

---

## 3. Sistema de Diseño Visual (Inspiración Nexora Dark)
La interfaz debe replicar la estética tecnológica, minimalista y de alto contraste de la referencia visual:

- **Paleta de colores:**
  - Fondo principal: `#000000` (Negro absoluto) y `#07080D` (Obsidiana).
  - Superficies/Tarjetas: `#0F1117` con bordes sutiles `1px solid rgba(255, 255, 255, 0.10)`.
  - Acento primario (CTA y marca): `#E52D27` / `#FF3B30` (Rojo carmesí vibrante).
  - Brillos ambientales (Hero): Gradientes radiales sutiles en azul cobalto (`#1E3A8A`), rojo (`#991B1B`) y violeta (`#4C1D95`).
  - Texto principal: `#FFFFFF` | Texto secundario: `#9CA3AF`.
  - **Código de color pedagógico (Regla de Oro para géneros alemanes):**
    - `der` (Masculino): Azul `#3B82F6`
    - `die` (Femenino): Rojo `#EF4444`
    - `das` (Neutro): Verde `#10B981`
- **Tipografía:** Sans-serif geométrica moderna (`Inter`, `Plus Jakarta Sans` o `Space Grotesk` vía Google Fonts), con titulares en peso `700/800` y tracking ajustado (`-0.03em`).
- **Estructura de la página (Layout):**
  1. **Navbar superior:** Logo `linguaVela` con acento rojo a la izquierda, 5 enlaces de navegación (`Empezar`, `Marco MCER`, `Gramática`, `Lecciones`, `Ejercicios`), botón píldora `Tutor IA` y selector `ES / DE` a la derecha.
  2. **Hero Section (2 columnas):**
     - Izquierda: Titular impactante en dos líneas (*"Domina El Alemán"*), subtítulo breve destacando **linguaVela**, y dos botones píldora (`Comenzar A0` en rojo sólido y `Explorar MCER` con borde sutil).
     - Derecha: Elemento gráfico 3D/SVG o CSS metálico-iridiscente con reflejos azul/rojo y el símbolo `DE` o emblema lingüístico.
  3. **Barra inferior de métricas (4 columnas con divisores verticales):**
     - `Niveles MCER`: `A0 – C2`
     - `Vocabulario A1`: `650 – 800`
     - `Plan de Acción`: `90 Días`
     - `Destrezas Clave`: `4 Áreas`
  4. **Módulos interactivos debajo del Hero:**
     - Guía de Pronunciación Figurada (8 reglas de oro + *Umlaute* `ä, ö, ü` y `ß`).
     - Entrenador de Géneros por Colores (`der` / `die` / `das`).
     - Constructor de Frases (Regla V2 del verbo en Posición 2).
     - Ejercicios didácticos autocorregibles extraídos de `primeraslecciones.md`.

---

## 4. Fuentes de Verdad Obligatorias
Antes de generar o modificar cualquier texto educativo, el agente **debe leer**:
1. `contect.md`: Para respetar los niveles oficiales del **Marco Común Europeo de Referencia (MCER / GER)**, las 4 destrezas evaluadas y la metodología científica (*Input Comprensible i+1*, *Chunking*, *Shadowing*, *SRS/FSRS*).
2. `primeraslecciones.md`: Para extraer exactamente las reglas gramaticales, tablas de conjugación/casos, vocabulario codificado por colores, diálogos y ejercicios prácticos.

**Regla de rigor:** No inventes reglas gramaticales ni cambies los ejemplos validados. Mantén las explicaciones en español claro y los ejemplos en alemán con su traducción y pronunciación figurada cuando corresponda al nivel A0/A1.

---

## 5. Flujo de Despliegue en GitHub Pages
Incluye siempre en el repositorio la configuración para publicar automáticamente:

### Opción A: GitHub Actions (Recomendada para Vite/React o HTML estático)
Crear `.github/workflows/deploy.yml`:
```yaml
name: Deploy linguaVela Deutsch to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Pages
        uses: actions/configure-pages@v5
      # Si usas Vite/Node, descomenta los siguientes pasos:
      # - uses: actions/setup-node@v4
      #   with:
      #     node-version: 20
      # - run: npm ci && npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.' # Cambiar a './dist' si compilas con Vite

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Opción B: Publicación directa desde rama
1. Ir a **Settings > Pages** en el repositorio de GitHub.
2. En **Source**, seleccionar **Deploy from a branch** (o **GitHub Actions** si se usa el workflow anterior).
3. Elegir la rama `main` y la carpeta `/ (root)` (o `/docs`).

---

## 6. Criterios de Calidad y Verificación
- **Responsividad:** Verificar en móvil (`375px`), tablet (`768px`) y escritorio (`1440px`) que el Hero y la barra de 4 métricas no desborden horizontalmente.
- **Accesibilidad:** Contraste mínimo WCAG AA entre textos blancos/grises y el fondo `#000000`.
- **Interactividad real:** Todos los botones del Hero, pestañas de niveles MCER y ejercicios prácticos deben funcionar sin errores en consola.
