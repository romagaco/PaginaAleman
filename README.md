# linguaVela — Módulo de Alemán (Deutsch A0–C2)

Plataforma web estática e interactiva para aprender **Alemán (*Deutsch als Fremdsprache – DaF*)** dentro del ecosistema **linguaVela**, diseñada y construida siguiendo las instrucciones de `agent.md`, el marco oficial europeo en `context.md` (referenciado como `contect.md`) y el temario completo de `primeraslecciones.md`.

La aplicación funciona **100% en el navegador sin backend**, guarda el progreso del estudiante en `localStorage`, utiliza rutas relativas (`./`) y está lista para desplegarse automáticamente en **GitHub Pages**.

---

## Contexto Pedagógico y Estándar Europeo (MCER / GER)

El contenido sigue el **Marco Común Europeo de Referencia para las Lenguas (MCER / GER)** avalado por **Goethe-Institut**, **telc**, **ÖSD** y **TestDaF**:

- **Niveles cubiertos:** Etapa previa **A0 (Cero Absoluto)** + los 6 niveles oficiales (**A1, A2, B1, B2, C1, C2**), con vocabulario estimado y progresión temática (*Wortschatzprogression*).
- **Las 4 Destrezas Comunicativas (*Die vier Fertigkeiten*):**
  1. *Hörverstehen / Hören* (*Globalverstehen, Selektives Verstehen, Detailverstehen*)
  2. *Leseverstehen / Lesen* (*Skimming, Scanning* y tipología textual)
  3. *Schriftlicher Ausdruck / Schreiben* (formularios, mensajes cortos, correos y ensayos)
  4. *Mündlicher Ausdruck / Sprechen* (*Dialogisches* y *Monologisches Sprechen*)
- **Metodología Científica linguaVela:** Cero memorización aislada en A0, codificación visual por colores (*Palacio de la Memoria*), *Chunking*, *Input Comprensible (i+1)*, *Shadowing* (10 min/día) y *SRS/FSRS*.
- **Plan de Acción de 90 Días:** Rutina diaria de 35–45 minutos distribuida en Mes 1 (`A0 → A1.1`), Mes 2 (`A1.1 → A1.2`) y Mes 3 (Consolidación *Goethe A1 / Start Deutsch 1*).

---

## Sistema de Diseño Visual ("Nexora Dark")

- **Fondo y superficies:** Negro absoluto (`#000000`), obsidiana (`#07080D`), tarjetas (`#0F1117`) con bordes translúcidos (`rgba(255, 255, 255, 0.10)`) y brillos radiales ambientales en azul cobalto, rojo carmesí, violeta y ámbar.
- **Hero de alto impacto:** Titular compacto *"Domina El Alemán"*, acento de marca `linguaVela` en rojo (`#E52D27`), emblema **3D metálico-iridiscente `DE`** construido en SVG/CSS y barra inferior de 4 métricas (`A0 – C2`, `650 – 800`, `90 Días`, `4 Áreas`).
- **Código de color pedagógico obligatorio para géneros alemanes:**
  - `der` (Masculino): **Azul** `#3B82F6`
  - `die` (Femenino): **Rojo** `#EF4444`
  - `das` (Neutro): **Verde** `#10B981`

---

## Módulos Interactivos Incluidos

1. **Mapa MCER (A0–C2), 4 Destrezas y Plan 90 Días:** Pestañas interactivas con competencias, vocabulario estimado, rutina diaria y ecosistema de recursos gratuitos.
2. **Fonética A0 (Desbloqueo Fonético):** Las 8 reglas de oro de lectura, *Umlaute* (`ä, ö, ü`), `ß`, consonantes clave (`ch`, `j`, `h`, `s`) y el **Hack de los Cognados** (~300 palabras) con audio en alemán mediante Web Speech API.
3. **Laboratorio de Gramática Visual:**
   - Tarjetas de sustantivos codificados por color con **Modo Entrenador** interactivo.
   - **Constructor de Oraciones** con regla **V2** (verbo conjugado siempre en Posición 2), preguntas (*W-Fragen* / *Ja-Nein*) y pinza verbal (**Satzklammer**).
   - Tablas claras de `sein` / `haben` / `lernen` (y cambios vocálicos), **Nominativ vs. Akkusativ** y negación (**`kein` vs. `nicht`**).
4. **Lecciones A0:** Las 15 frases de supervivencia con progreso guardado, diálogos reales (*Im Café* y *Sich vorstellen*) con pronunciación figurada activable y *Chunks* de oro.
5. **7 Ejercicios Autocorregibles (`primeraslecciones.md`):** Validación instantánea, retroalimentación pedagógica, solucionario desplegable y progreso persistido en `localStorage`.
6. **Tutor IA Local y Selector `ES / DE`:** Asistente pedagógico 100% client-side accesible desde la barra superior junto con alternancia de interfaz en español y alemán.

---

## Desarrollo Local con Bun

Este proyecto utiliza **Bun** como gestor de paquetes y **Vite + React + TypeScript**:

```bash
# Instalar dependencias
bun install

# Servidor de desarrollo local
bun run dev

# Compilar sitio estático en ./dist (con rutas relativas)
bun run build

# Previsualizar la compilación de producción
bun run preview
```

---

## Despliegue en GitHub Pages

El proyecto ya incluye toda la configuración necesaria:

- `vite.config.ts` configurado con `base: './'` para rutas relativas compatibles con `https://<usuario>.github.io/<repo>/`.
- Archivo `.nojekyll` en la raíz y en `public/.nojekyll` (copiado automáticamente a `dist/.nojekyll`).
- Workflow automático en `.github/workflows/deploy.yml` que instala dependencias con Bun, compila `./dist` y despliega a GitHub Pages al hacer push a `main`.

---

## Fuentes Documentales en la Raíz

- `agent.md` — Lineamientos de arquitectura, estética y despliegue de eBUN.
- `context.md` — Estándar oficial MCER/GER, metodología científica y plan de 90 días.
- `primeraslecciones.md` — Contenido completo de fonética, gramática A1, vocabulario, diálogos y los 7 ejercicios con solucionario.
