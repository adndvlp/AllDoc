# AllDoc — SDD de CSS

**Estado:** propuesta para revisión; no autoriza todavía la implementación.  
**Fecha de referencia:** 29 de noviembre de 2026.  
**Lenguaje:** CSS (Cascading Style Sheets).  
**Fuente de contenido prevista:** `specs/css.md`.  
**Ruta base:** `/apuntes/lenguajes/css/`.

Convenciones de este SDD: **Hecho** = respaldado por las referencias; **Propuesta** = decisión de diseño de AllDoc pendiente de aprobación; **Pendiente** = criterio que aún requiere evidencia. Los resultados de ejemplo son de referencia, no resultados de una ejecución realizada. La guía adjunta [G] establece el contexto y el contrato; no se presupone acceso al código del repositorio.

## 1. Punto de partida y alcance

### Objetivo y versión de referencia

CSS es un lenguaje declarativo de hojas de estilo que describe la presentación de documentos estructurados. AllDoc enseñará a seleccionar elementos, resolver conflictos entre declaraciones y construir interfaces adaptables, además de ofrecer consulta rápida por propiedad, función, selector y regla `@`. Se mantiene en **Lenguajes**, con HTML como prerrequisito mínimo (elementos, atributos, clases, identificadores y jerarquía DOM); no exige JavaScript para aprender CSS puro.

**Hecho:** CSS moderno evoluciona por módulos con niveles independientes. Se adopta [CSS Snapshot 2025, nota de grupo W3C del 18-09-2025][W1] como corte documental explícito, complementado por referencias de módulos posteriores cuando proceda. No se presenta como «CSS 4» ni se supone que el Snapshot garantice implementación en todos los navegadores. El nivel de cada módulo y la disponibilidad real de sus características son dimensiones distintas.

**Propuesta:** usar CSS estándar, sin preprocesador obligatorio. El navegador interpreta el CSS, construye el modelo de estilos, resuelve la cascada y realiza layout y pintura; HTML aporta el documento de prueba. No se necesita compilador WASM, Node.js, biblioteca estándar de programación ni instalación de paquetes para CSS nativo. Las APIs CSSOM son Web APIs de inspección y manipulación, no sintaxis CSS. Chromium/Blink, Firefox/Gecko y Safari/WebKit constituyen la matriz de motores candidata; se fijarán versiones reales en cada entrega, incluyendo navegador móvil. Los ejemplos de pantalla serán prioritarios; impresión, preferencias del sistema y características recientes tendrán requisitos explícitos. [W1] [M1] [B1]

Política editorial de compatibilidad:

- Núcleo: características interoperables, priorizando Baseline ampliamente disponible y verificaciones en la matriz de AllDoc.
- Extensión: funciones recientes con disponibilidad diferenciada, fallback cuando sea útil y prueba por característica. Baseline es señal de disponibilidad, no sustituto de pruebas, ni define por sí solo los navegadores mínimos del producto.
- Experimental: no mezclar con ejemplos base. `if()`, `@function`, `random()`, `corner-shape`, `shape()`, posicionamiento por anclas y transiciones de vista se revisarán individualmente; esta clasificación es una cola de investigación, no una afirmación de que todas sean experimentales o incompatibles en la fecha de referencia.
- Fuera de CSS nativo: Sass/SCSS, Less, PostCSS, Tailwind, Bootstrap, CSS-in-JS, CSS Modules como herramienta de build y frameworks. Enlaces de continuidad, sin duplicar las fichas de CSS. SVG, HTML, DOM y JavaScript se explican solo hasta lo necesario para el ejemplo.

### Inventario de fuentes y transformación del material inicial

| Material inspeccionado | Cobertura y destino propuesto | Tratamiento |
| --- | --- | --- |
| [G] Guía SDD de lenguajes | Secciones 1–8; contrato, ejecución, entregas | Conservar requisitos; adaptar Resultado a una salida visual. |
| [A1] URJC, abril 2026, cap. 2.1–2.2 (páginas PDF 36–39) | `fundamentos`, `selectores` | Mantener separación de estructura y presentación, tres formas de inclusión y glosario; precisar declaración y propiedad. |
| [A1] cap. 2.3 (39–44) | `selectores`, `cascada` | Conservar ejercicios de coincidencia; separar coincidencia de selector, herencia, especificidad y orden. Añadir combinadores, atributos y pseudoselectores. |
| [A1] cap. 2.4 (45–47) | `valores-unidades`, `colores`, `funciones` | Conservar nombres, hex y medidas; completar unidades modernas, alpha y espacios de color. |
| [A1] cap. 2.5 (47–49) | `tipografia`, `bordes`, `flujo-display` | Separar tipografía, decoración, borde y presentación de cajas. La figura de la p. 49 ejemplifica la regla y block/inline. |
| [A1] cap. 2.6 (50–54) | `modelo-cajas`, `dimensiones`, `fondos`, `desbordamiento`, `flujo-display`, `posicionamiento` | Mantener el esquema de la p. 51, cálculo de la p. 53 y comparación visual de la p. 54; añadir `box-sizing` y distinguir borde de margen externo. |
| [A1] cap. 3 (55–69) | `responsive`, `flexbox`, `grid`, `interfaz`, `accesibilidad` | Aprovechar viewport, enfoque adaptable y patrones UI, no trasladar clases Bootstrap como si fueran CSS nativo. |
| [A2] Diseño de Interfaces Web, unidad 2 | Estilos, maquetación, formularios, diseño adaptable y patrones | Usar su índice para cobertura; Jekyll y unidad Bootstrap quedan fuera. |
| [A3] Estructura con CSS | Flujo, tamaños, cajas, posición, flotantes, multicolumna, Flexbox y media queries | Mantener casos de diagnóstico de layout tradicional, sin hacer de `float` la solución moderna por defecto. |
| [M1] MDN CSS | Consulta de todos los grupos | Referencia técnica de propiedades, selectores, reglas, valores y compatibilidad por ficha. |
| [A4] web.dev Learn CSS | Completar fundamentos y layout; efectos, interacción, lógica, animaciones | Usar como contraste de cobertura y progresión; ejemplos originales. |
| [A5] web.dev Learn Responsive Design | Responsive, propiedades lógicas, preferencias, imágenes, accesibilidad | Completar patrones y pruebas de tamaños, texto y entrada. |
| [A6] LenguajeCSS.com | Sus 11 bloques cubren desde sintaxis hasta lógica moderna, efectos y dibujos | Ampliar el mapa, agrupar por concepto y trasladar novedades a revisión de compatibilidad. |
| [A7] Freeditorial, ficha del libro | Diseño visual como lectura complementaria | Solo se pudo consultar la página descriptiva, no el texto ni edición del libro. No se usa para justificar semántica ni temario detallado. |
| [W1–W4], [B1], [T1–T8] | Estándares, compatibilidad y arquitectura de práctica | Verificar semántica y viabilidad; no equivalen a evidencia de integración. |

### Correcciones explícitas a los apuntes

No se editarán los archivos adjuntos. Se redactarán fichas nuevas, con estas precisiones deliberadas:

| Punto de los apuntes | Criterio para AllDoc |
| --- | --- |
| «Atributo CSS» (pp. 38–39) | Usar **propiedad CSS**; una declaración contiene propiedad y valor, y un bloque puede contener varias declaraciones. Reservar atributo para HTML y selectores de atributos. [W2] |
| Selectores y descendientes (pp. 39–43) | Un selector selecciona los elementos que coinciden, no todos sus descendientes automáticamente. La herencia depende de la propiedad. `*` no equivale a `body`. [W3] [M1] |
| Colisión simplificada (p. 44) | La especificidad no decide por sí sola: considerar origen, importancia, capas y otros criterios aplicables antes de desempatar por orden; explicar transiciones y animaciones aparte. [W3] |
| ID único (p. 44) | La unicidad es requisito de HTML; CSS puede seleccionar más de un elemento si un documento incorrecto repite el ID. [M1] |
| `px` como unidad relativa (p. 45) | Clasificarlo como longitud absoluta CSS, no como píxel físico. El zoom y DPR pueden afectar su representación. Los porcentajes dependen de cada propiedad. [W4] |
| `backgroud-color` (p. 46) | Corregir a `background-color`; usar `color` para texto. |
| Block/inline como clasificación rígida de HTML (p. 48) | Diferenciar semántica y modelo de contenido HTML de `display` y cajas CSS; `display: block` no corrige un anidamiento HTML inválido. [M1] |
| Seis partes de la caja (pp. 50–53) | Diferenciar las cuatro áreas (contenido, padding, borde, margen) de las capas de pintura del fondo. El ejemplo de 480 px incluye márgenes: border box de 420 px, content box de 300 px bajo `content-box`. |
| Responsive y zoom (pp. 56–59) | Usar meta viewport sin bloquear zoom. No equiparar responsive design con rejilla Bootstrap ni sus breakpoints con estándares CSS. [A5] |

### Alcance de publicación

- **Punto 1:** inventario, árbol completo, contrato y una ficha piloto; no publicar grupos vacíos.
- **Bloque A:** base consultable (fundamentos, selección, cascada, valores, colores, cajas, flujo y dimensiones).
- **Bloque B:** presentación y maquetación (tipografía, fondos, bordes, desbordamiento, posicionamiento, Flexbox, Grid, flotantes y alineación).
- **Bloque C:** CSS moderno y adaptable (custom properties, funciones, responsive, propiedades lógicas, UI, accesibilidad, transformaciones y movimiento).
- **Bloque D:** técnicas avanzadas, diagnóstico y proyecto integrador. Publicar novedades solo tras verificar su alcance; lo no interoperable se identifica y queda como lectura/local cuando corresponda.

El contenido editorial puede publicarse con pasos locales antes de la práctica integrada. No se promete un catálogo exhaustivo de todas las propiedades existentes: el alcance concreto es el árbol de la sección 2.

## 2. Temario y dependencias

### Árbol de grupos y fichas

**Propuesta:** las claves de grupo y ficha son estables y minúsculas, con guiones; las fichas se identifican por su ruta compuesta. Cada grupo empieza por `Definición (definicion)`. Las expresiones técnicas mantienen su sintaxis visible; las claves no contienen símbolos de CSS. La columna de fuentes se refiere a la cobertura pedagógica, no a que se haya leído cada página enlazada de los índices. Antes de redactar cada ficha se verificará su página de referencia específica, sintaxis, requisitos y compatibilidad.

**Fundamentos** — `fundamentos` · Bloque A · Prerrequisitos: HTML básico. Fuentes: [A1 §2.1–2.2; M1; W2; A6].

- Definición — `definicion` (Reglas, declaraciones y comentarios).
- Reglas y declaraciones — `reglas`.
- Comentarios — `comentarios`.
- Hoja interna (`style`) — `hoja-interna`.
- Hoja externa (`link`) — `hoja-externa`.
- Estilo en línea (`style`) — `estilo-en-linea`.
- `@import` — `import`.
- Reglas `@` y bloques — `reglas-arroba`.
- Recuperación de errores — `recuperacion-errores`.

Prueba representativa del grupo: Editar `color` cambia el texto; una declaración inválida no invalida necesariamente las demás.

**Selectores** — `selectores` · Bloque A · Prerrequisitos: fundamentos. Fuentes: [A1 §2.3; M1; A4; A6].

- Definición — `definicion` (Coincidencia, combinaciones y estados).
- `*` — `universal`.
- Selector de tipo — `tipo`.
- `.clase` — `clase`.
- `#id` — `id`.
- `[attr]` y operadores — `atributo`.
- Listas de selectores (`,`) — `lista`.
- Selectores compuestos — `compuestos`.
- Descendiente (espacio) — `descendiente`.
- Hijo (`>`) — `hijo`.
- Hermano adyacente (`+`) — `hermano-adyacente`.
- Hermanos posteriores (`~`) — `hermanos`.
- Pseudoclases de estado (`:hover`, `:active`, `:focus`, `:focus-visible`, `:checked`, `:disabled`) — `pseudoclases`.
- Pseudoclases estructurales (`:first-child`, `:last-child`, `:nth-child()`, `:nth-of-type()`) — `estructurales`.
- `:not()` — `not`.
- `:is()` — `is`.
- `:where()` — `where`.
- `:has()` — `has`.
- Pseudoelementos `::before`, `::after` y `content` — `pseudoelementos`.
- `::first-letter`, `::first-line`, `::selection` — `pseudoelementos-texto`.
- `::marker` — `marker`.
- Anidamiento CSS (`&`) — `nesting`.

Prueba representativa del grupo: Un DOM fijo permite contar coincidencias y comparar `p.aviso`, `p .aviso` y `p, .aviso`; comprobar pseudoestados por interacción.

**Cascada y herencia** — `cascada` · Bloque A · Prerrequisitos: selectores. Fuentes: [A1 §2.3; W3; A4; M1].

- Definición — `definicion` (Resolución de conflictos, valores y capas).
- Origen e importancia (`!important`) — `origen-importancia`.
- Especificidad — `especificidad`.
- Orden de aparición — `orden`.
- Herencia — `herencia`.
- `initial`, `inherit`, `unset`, `revert`, `revert-layer` — `valores-globales`.
- `@layer` — `layer`.
- Valores especificados, computados, usados y reales — `valores-resueltos`.

Prueba representativa del grupo: Cambiar orden solo modifica el ganador si los criterios previos empatan; `:where()` no añade especificidad.

**Valores y unidades** — `valores-unidades` · Bloque A · Prerrequisitos: fundamentos. Fuentes: [A1 §2.4; W4; A4; A6].

- Definición — `definicion` (Tipos de valores y unidades).
- Números, enteros, cadenas e identificadores — `tipos`.
- `px`, `cm`, `mm`, `in`, `pt`, `pc`, `Q` — `longitudes-absolutas`.
- `em`, `rem`, `ex`, `ch`, `lh`, `rlh` — `longitudes-relativas`.
- Porcentajes — `porcentajes`.
- `vw`, `vh`, `vmin`, `vmax`, `svh`, `lvh`, `dvh` y variantes — `viewport`.
- `deg`, `rad`, `turn`, `grad` — `angulos`.
- `s`, `ms` — `tiempo`.
- `dpi`, `dppx`, `dpcm` — `resolucion`.
- `fr` (referencia cruzada a Grid) — `fr`.

Prueba representativa del grupo: Con fuente raíz de 16px, `2rem` resuelve a 32px en el caso controlado; 50% del contenedor de 400px da 200px de ancho.

**Colores** — `colores` · Bloque A · Prerrequisitos: valores-unidades. Fuentes: [A1 §2.4; M1; A4; A6].

- Definición — `definicion` (Representación y composición de color).
- `color` y colores nombrados — `color`.
- Hexadecimal `#RGB`, `#RGBA`, `#RRGGBB`, `#RRGGBBAA` — `hex`.
- `rgb()` y `rgba()` — `rgb`.
- `hsl()` y `hsla()` — `hsl`.
- Alpha, `transparent` y `currentColor` — `alpha`.
- `hwb()` — `hwb`.
- `oklch()`, `oklab()`, `lab()`, `lch()` — `oklch`.
- `color()` y espacios de color — `color-function`.
- `color-mix()` — `color-mix`.
- Sintaxis de color relativo — `colores-relativos`.

Prueba representativa del grupo: Comparar dos notaciones de sRGB con valores resueltos equivalentes; alpha no afecta igual que `opacity` al conjunto.

**Modelo de cajas** — `modelo-cajas` · Bloque A · Prerrequisitos: valores-unidades. Fuentes: [A1 §2.6; A3; A4; M1].

- Definición — `definicion` (Áreas, medidas y espacio).
- `margin` y `margin: auto` — `margin`.
- `padding` — `padding`.
- `border` y sus dimensiones — `border`.
- `box-sizing` — `box-sizing`.
- Colapso de márgenes — `colapso-margenes`.

Prueba representativa del grupo: Caja de 100px + 2×10px padding + 2×2px borde: 124px con content-box y 100px con border-box.

**Dimensiones** — `dimensiones` · Bloque A · Prerrequisitos: modelo-cajas. Fuentes: [A3; M1; A4; A6].

- Definición — `definicion` (Tamaño intrínseco y restricciones).
- `width` — `width`.
- `height` — `height`.
- `min-width`, `max-width` — `min-max-width`.
- `min-height`, `max-height` — `min-max-height`.
- `min-content`, `max-content`, `fit-content` — `intrinsecos`.
- `aspect-ratio` — `aspect-ratio`.
- Tamaños `auto` y porcentajes — `auto`.

Prueba representativa del grupo: Un elemento de width 500px con max-width 300px no supera 300px bajo condiciones controladas.

**Flujo y display** — `flujo-display` · Bloque A · Prerrequisitos: modelo-cajas, dimensiones. Fuentes: [A1 §2.5–2.6; A3; A4; M1].

- Definición — `definicion` (Flujo normal y contextos de formato).
- Flujo normal — `flujo-normal`.
- `display` (valores externos e internos) — `display`.
- `block`, `inline`, `inline-block` — `block-inline`.
- `display: none` — `display-none`.
- `visibility` — `visibility`.
- `flow-root` y contexto de formato — `flow-root`.
- `display: contents` — `display-contents`.

Prueba representativa del grupo: Comparar posición del hermano siguiente al ocultar con `display: none` y `visibility: hidden`.

**Tipografía y texto** — `tipografia` · Bloque B · Prerrequisitos: valores-unidades, colores, flujo-display. Fuentes: [A1 §2.5; A4; A5; A6].

- Definición — `definicion` (Fuentes, legibilidad y composición).
- `font-family` y fuentes de respaldo — `font-family`.
- `font-size` — `font-size`.
- `font-weight` — `font-weight`.
- `font-style` — `font-style`.
- `font` (abreviatura) — `font`.
- `line-height` — `line-height`.
- `letter-spacing`, `word-spacing` — `letter-spacing`.
- `text-align` — `text-align`.
- `vertical-align` — `vertical-align`.
- `text-decoration` — `text-decoration`.
- `text-transform` — `text-transform`.
- `text-indent` — `text-indent`.
- `white-space` — `white-space`.
- `overflow-wrap`, `word-break`, `hyphens` — `overflow-wrap`.
- `text-wrap` — `text-wrap`.
- `text-shadow` — `text-shadow`.
- `@font-face` y `font-display` — `font-face`.
- Fuentes variables y `font-variation-settings` — `font-variable`.

Prueba representativa del grupo: Medir salto de línea y altura bajo un ancho fijo; fuentes locales controladas sin exigir métricas idénticas de fuentes del sistema.

**Fondos e imágenes** — `fondos` · Bloque B · Prerrequisitos: colores, modelo-cajas. Fuentes: [A1 §2.6; A4; A6].

- Definición — `definicion` (Pintura, gradientes y elementos reemplazados).
- `background-color` — `background-color`.
- `background-image` y `url()` — `background-image`.
- `background-repeat` — `background-repeat`.
- `background-position` — `background-position`.
- `background-size` — `background-size`.
- `background-clip`, `background-origin` — `background-clip-origin`.
- `background-attachment` — `background-attachment`.
- `background` y capas múltiples — `background`.
- `linear-gradient()` — `linear-gradient`.
- `radial-gradient()` — `radial-gradient`.
- `conic-gradient()` y variantes repeating — `conic-gradient`.
- `object-fit` — `object-fit`.
- `object-position` — `object-position`.
- `image-set()` — `image-set`.

Prueba representativa del grupo: Una imagen de proporción 2:1 en caja cuadrada distingue `cover` de `contain`; la prueba usa recurso local fijo.

**Bordes y contornos** — `bordes` · Bloque B · Prerrequisitos: modelo-cajas, colores. Fuentes: [A1 §2.5; A4; A6].

- Definición — `definicion` (Estilos de borde, formas y relieve).
- `border-width` — `border-width`.
- `border-style` — `border-style`.
- `border-color` — `border-color`.
- `border-radius` — `border-radius`.
- `border-image` — `border-image`.
- `outline`, `outline-offset` — `outline`.
- `box-shadow` — `box-shadow`.

Prueba representativa del grupo: Cambiar outline o sombra no cambia el ancho del border box; cambiar el grosor del borde sí bajo content-box.

**Desbordamiento** — `desbordamiento` · Bloque B · Prerrequisitos: dimensiones, flujo-display. Fuentes: [A1 §2.6; A4; A6].

- Definición — `definicion` (Contenido que excede su caja).
- `overflow`, `overflow-x`, `overflow-y` — `overflow`.
- `text-overflow` — `text-overflow`.
- Barras de desplazamiento y `scrollbar-gutter` — `scrollbar`.
- `scroll-behavior` — `scroll-behavior`.
- `overscroll-behavior` — `overscroll`.
- `scroll-snap-type`, `scroll-snap-align` — `scroll-snap`.

Prueba representativa del grupo: Un bloque de ancho fijo con texto largo tiene scrollWidth mayor que clientWidth; verificar con overflow auto.

**Posicionamiento y apilamiento** — `posicionamiento` · Bloque B · Prerrequisitos: flujo-display, dimensiones, desbordamiento. Fuentes: [A1 §2.6; A3; A4; A6].

- Definición — `definicion` (Referencias espaciales y superposición).
- `position: static` — `position-static`.
- `position: relative` — `relative`.
- `position: absolute` — `absolute`.
- `position: fixed` — `fixed`.
- `position: sticky` — `sticky`.
- `top`, `right`, `bottom`, `left`, `inset` — `inset`.
- Bloque contenedor — `containing-block`.
- `z-index` — `z-index`.
- Contextos de apilamiento — `stacking-context`.

Prueba representativa del grupo: Elemento absolute con ancestro relative: rectángulos relativos verificables; sticky requiere área de scroll y umbral.

**Flexbox** — `flexbox` · Bloque B · Prerrequisitos: flujo-display, dimensiones. Fuentes: [A3; A4; A6; M1].

- Definición — `definicion` (Layout unidimensional).
- `display: flex` y `inline-flex` — `display-flex`.
- `flex-direction` — `flex-direction`.
- `flex-wrap`, `flex-flow` — `flex-wrap`.
- `flex-grow` — `flex-grow`.
- `flex-shrink` — `flex-shrink`.
- `flex-basis` — `flex-basis`.
- `flex` — `flex`.
- `order` — `order`.
- Tamaño mínimo y desbordamiento — `flex-min-size`.

Prueba representativa del grupo: Tres ítems de base 100px en un contenedor 600px sin gap y grow 1 ocupan 200px cada uno bajo condiciones controladas.

**Grid** — `grid` · Bloque B · Prerrequisitos: flujo-display, dimensiones, valores-unidades. Fuentes: [A4; A6; M1].

- Definición — `definicion` (Layout bidimensional).
- `display: grid` y `inline-grid` — `display-grid`.
- `grid-template-columns` — `template-columns`.
- `grid-template-rows` — `template-rows`.
- `repeat()` — `repeat`.
- `minmax()` — `minmax`.
- `auto-fit`, `auto-fill` — `auto-fit-fill`.
- Líneas, `grid-column`, `grid-row` y `span` — `grid-lines`.
- `grid-template-areas`, `grid-area` — `grid-areas`.
- `grid-auto-flow` — `grid-auto-flow`.
- Rejilla implícita (`grid-auto-rows`, `grid-auto-columns`) — `implicit-grid`.
- `subgrid` — `subgrid`.

Prueba representativa del grupo: Dos columnas 1fr 2fr en 300px sin gap y contenido corto dan 100px y 200px.

**Alineación y separación** — `alineacion` · Bloque B · Prerrequisitos: flexbox, grid. Fuentes: [A3; A4; A6; M1].

- Definición — `definicion` (Box Alignment compartido).
- `gap`, `row-gap`, `column-gap` — `gap`.
- `justify-content` — `justify-content`.
- `align-items` — `align-items`.
- `align-content` — `align-content`.
- `justify-items` — `justify-items`.
- `align-self` — `align-self`.
- `justify-self` — `justify-self`.
- `place-items`, `place-content`, `place-self` — `place`.
- Centrado horizontal y vertical — `centrado`.

Prueba representativa del grupo: Comparar ejes en flex-direction column y row; `justify-items` no alinea flex items; medir gap en ambos modelos.

**Flotantes y columnas** — `flotantes-columnas` · Bloque B · Prerrequisitos: flujo-display, dimensiones. Fuentes: [A3; A4; A6].

- Definición — `definicion` (Flujo alrededor de contenido y multicolumna).
- `float` — `float`.
- `clear` — `clear`.
- Clearfix histórico y `flow-root` — `clearfix`.
- `column-count`, `column-width`, `columns` — `multicolumna`.
- `column-rule` y separación — `column-gap-rule`.
- `break-before`, `break-after`, `break-inside` — `break`.

Prueba representativa del grupo: El texto rodea un flotante y `clear` desplaza el elemento de referencia; comparar contención del flotante.

**Propiedades personalizadas** — `propiedades-personalizadas` · Bloque C · Prerrequisitos: cascada, valores-unidades. Fuentes: [A4; A6; M1].

- Definición — `definicion` (Tokens, herencia y registro).
- `--nombre` y ámbito — `custom-properties`.
- `var()` y fallback — `var`.
- Valores inválidos en tiempo de cómputo — `invalid-at-computed-value`.
- `env()` — `env`.
- `@property` — `property`.

Prueba representativa del grupo: Una variable definida en padre cambia color del hijo; fallback actúa cuando la variable falta, no simplemente ante cualquier valor incompatible.

**Funciones CSS** — `funciones` · Bloque C · Prerrequisitos: valores-unidades, propiedades-personalizadas. Fuentes: [A4; A6; W4].

- Definición — `definicion` (Cálculo declarativo).
- `calc()` — `calc`.
- `min()` — `min`.
- `max()` — `max`.
- `clamp()` — `clamp`.
- `attr()` (contenido y usos tipados) — `attr`.
- `round()`, `mod()`, `rem()`, `abs()`, `sign()` — `matematicas`.
- `sin()`, `cos()`, `tan()` y funciones relacionadas — `trigonometria`.

Prueba representativa del grupo: Con 400px disponibles, `calc(100% - 40px)` produce 360px; clamp respeta límites bajo condiciones fijas.

**Propiedades lógicas** — `propiedades-logicas` · Bloque C · Prerrequisitos: modelo-cajas, alineacion. Fuentes: [A4; A5; A6].

- Definición — `definicion` (Ejes del documento y dirección).
- `writing-mode` — `writing-mode`.
- `direction` y `dir` HTML — `direction`.
- `inline-size`, `block-size` y límites — `inline-block-size`.
- `margin-inline`, `padding-block` y variantes — `logical-spacing`.
- Bordes lógicos e `inset-inline`, `inset-block` — `logical-border-inset`.

Prueba representativa del grupo: Cambiar dir de ltr a rtl mueve el margen inline-start sin modificar el CSS.

**Diseño adaptable** — `responsive` · Bloque C · Prerrequisitos: flexbox, grid, funciones, propiedades-logicas. Fuentes: [A1 cap.3; A2; A5; A6; M1].

- Definición — `definicion` (Adaptación al viewport, contenedor y preferencias).
- Viewport y meta viewport — `viewport-meta`.
- `@media` y tipos de medio — `media`.
- Breakpoints y rangos — `breakpoints`.
- Mobile first y mejora progresiva — `mobile-first`.
- `@supports` y fallback — `supports`.
- `container-type`, `container-name` — `container-type`.
- `@container` — `container`.
- Unidades `cqw`, `cqh`, `cqi`, `cqb`, `cqmin`, `cqmax` — `container-units`.
- Imágenes fluidas y relación con `picture`/`srcset` — `responsive-media`.
- `@media print`, `@page` — `print`.
- `prefers-color-scheme`, `prefers-reduced-motion`, `forced-colors`, `hover`, `pointer` — `preferences`.

Prueba representativa del grupo: A 320px una columna y a 768px dos; una container query cambia al redimensionar su contenedor, no necesariamente el viewport.

**Interfaz de usuario** — `interfaz` · Bloque C · Prerrequisitos: selectores, bordes, tipografia, responsive. Fuentes: [A1 cap.3; A2; A4; A6].

- Definición — `definicion` (Controles, listas y tablas).
- `cursor` — `cursor`.
- `pointer-events` — `pointer-events`.
- `user-select` — `user-select`.
- `appearance` — `appearance`.
- `accent-color` — `accent-color`.
- `color-scheme` — `color-scheme`.
- `resize` — `resize`.
- `list-style` y marcadores — `list-style`.
- `counter-reset`, `counter-increment`, `counter()`, `counters()` — `counter`.
- `border-collapse`, `border-spacing`, `table-layout`, `caption-side` — `tables`.
- Estilos de formularios y estados nativos — `forms`.
- Estilos de `dialog`, `popover` y `::backdrop` — `popover`.

Prueba representativa del grupo: Un checkbox cambia de estado por teclado y conserva su semántica; una tabla fija limita su ancho según el caso.

**Accesibilidad** — `accesibilidad` · Bloque C · Prerrequisitos: interfaz, colores, responsive. Fuentes: [A1 §2.1; A5; M1].

- Definición — `definicion` (Legibilidad, foco y preferencias).
- Contraste y uso no exclusivo del color — `contraste`.
- Foco visible y navegación por teclado — `foco`.
- Zoom, reflow y texto ampliado — `zoom-reflow`.
- Orden visual frente a DOM — `orden-lectura`.
- Ocultación visual y árbol de accesibilidad — `ocultacion`.
- Movimiento reducido — `movimiento`.
- Colores forzados y modos de contraste — `forced-colors`.

Prueba representativa del grupo: Comprobar orden de tabulación y foco visible, zoom 200% y reflow a 320px; no inferir accesibilidad solo de una captura.

**Transformaciones** — `transformaciones` · Bloque C · Prerrequisitos: valores-unidades, posicionamiento. Fuentes: [A4; A6; M1].

- Definición — `definicion` (Geometría visual 2D/3D).
- `transform` — `transform`.
- `translate()` y `translate` — `translate`.
- `rotate()` y `rotate` — `rotate`.
- `scale()` y `scale` — `scale`.
- `skew()` — `skew`.
- `transform-origin` — `transform-origin`.
- Transformaciones 3D (`rotateX()`, `rotateY()`, `translateZ()`) — `transform-3d`.
- `perspective`, `perspective-origin` — `perspective`.
- `transform-style`, `backface-visibility` — `transform-style`.

Prueba representativa del grupo: Una traslación cambia rectángulo visual sin reubicar al hermano en flujo normal.

**Transiciones y animaciones** — `animaciones` · Bloque C · Prerrequisitos: transformaciones, cascada, accesibilidad. Fuentes: [A4; A6; M1].

- Definición — `definicion` (Movimiento declarativo).
- `transition` y propiedades largas — `transition`.
- `linear`, `ease`, `cubic-bezier()`, `steps()` — `timing-functions`.
- `@keyframes` — `keyframes`.
- `animation` y propiedades largas — `animation`.
- `animation-play-state`, iteraciones, dirección y fill mode — `animation-state`.
- Patrón de movimiento reducido — `reduced-motion`.

Prueba representativa del grupo: Al pausar una animación en un tiempo controlado cambia el valor visual sin depender de sleeps; comprobar fallback reduced motion.

**Efectos visuales** — `efectos` · Bloque D · Prerrequisitos: fondos, bordes, posicionamiento, transformaciones. Fuentes: [A4; A6; M1].

- Definición — `definicion` (Composición, recortes y formas).
- `opacity` — `opacity`.
- `filter` — `filter`.
- `backdrop-filter` — `backdrop-filter`.
- `mix-blend-mode`, `background-blend-mode`, `isolation` — `blend-mode`.
- `clip-path` — `clip-path`.
- `mask` y `mask-image` — `mask`.
- `shape-outside` — `shape-outside`.
- `circle()`, `ellipse()`, `polygon()`, `inset()` — `shapes`.
- Dibujos con CSS y pseudoelementos — `dibujos`.

Prueba representativa del grupo: Comparar recorte visual y caja de layout; usar imagen local o gradientes, sin recursos remotos.

**Organización y depuración** — `organizacion` · Bloque D · Prerrequisitos: cascada, propiedades-personalizadas, responsive. Fuentes: [A2; A4; A6; M1].

- Definición — `definicion` (Mantenimiento y diagnóstico).
- Shorthands y reinicio de longhands — `shorthands`.
- Organización de hojas y convenciones de clases — `arquitectura`.
- `@scope` — `scope`.
- DevTools: reglas, estilos resueltos y layout — `devtools`.
- Compatibilidad, prefijos, fallbacks y Baseline — `compatibilidad`.
- CSSOM, `CSS.supports()` y `getComputedStyle()` — `cssom`.
- Coste de layout/pintura y `contain`, `content-visibility` — `rendimiento`.
- Validación CSS y errores frecuentes — `validacion`.

Prueba representativa del grupo: Identificar regla descartada, no coincidencia y conflicto de cascada como problemas distintos.

**Características en evolución** — `evolucion` · Bloque D · Prerrequisitos: organizacion, animaciones, responsive. Fuentes: [A4; A6; W1; M1].

- Definición — `definicion` (Ampliación condicionada por evidencia).
- Posicionamiento por anclas — `anchor-position`.
- Transiciones de vista — `view-transitions`.
- Animaciones vinculadas al scroll — `scroll-animations`.
- `if()`, `@function` — `conditional-functions`.
- `random()` — `random`.
- `corner-shape`, `shape()` — `formas-recientes`.

Prueba representativa del grupo: Cada ficha necesita evidencia de módulo y soporte; si falta, mantenerla en inventario, sin prometer ejecución ni fallback inexistente.

**Proyecto integrador** — `proyecto-integrador` · Bloque D · Prerrequisitos: fundamentos a accesibilidad, organizacion. Fuentes: [A1 cap.3 como motivación; A2; A4; A5].

- Definición — `definicion` (Aplicación de catálogo adaptable).
- Estructura HTML y recursos — `estructura`.
- Tokens, tipografía y cajas — `estilos-base`.
- Layout adaptable Flexbox y Grid — `layout`.
- Estados de interacción y accesibilidad — `estados`.
- Comprobación visual y funcional — `verificacion`.

Prueba representativa del grupo: Catálogo de tres tarjetas, formulario y estados; objetivos de la sección 4.

**Inventario propuesto:** 29 grupos y 282 fichas (incluidas las definiciones y el grupo condicionado de evolución). El número es de planificación, no de fichas ya publicadas.

### Criterios de granularidad y dependencias

Las abreviaturas y propiedades relacionadas se agrupan cuando requieren la misma explicación; se indexan también sus variantes (p. ej., `padding-left`, `flex-flow`, `animation-duration`). Las funciones de uso frecuente tienen ficha independiente. Cuando una ficha abarque múltiples variantes, cada variante necesita ejemplo o referencia cruzada y estado de compatibilidad propio; se dividirá antes de publicar si las diferencias no caben en una consulta breve. `fr` vive como introducción de unidades y enlaza a Grid para su semántica; `gap` y alineación tienen una sola ficha canónica por propiedad. Las fichas de Flexbox y Grid pueden incluir mini casos de alineación como prerrequisito local, sin duplicar la ficha de referencia posterior. El orden es pedagógico; dentro de cada entrega se permiten enlaces a conceptos aún no publicados únicamente si no generan rutas rotas.

### Ejercicio integrador

Un catálogo de material de estudio, con tres tarjetas, filtros representados por controles HTML nativos (sin lógica de filtrado), navegación, estados y formulario de contacto demostrativo sin envío. El objetivo es pasar de HTML legible sin CSS a una interfaz adaptable: tokens con custom properties, tipografía, cajas, Flexbox para acciones y Grid para tarjetas, consultas de medios y contenedor, foco visible y ajuste a preferencias. El alumno modifica anchos y estilos sin JavaScript de usuario. Se evalúa el resultado descrito en la sección 4; si se añade filtrado funcional o envío real se tratará como extensión de HTML/JS, fuera de CSS puro.

## 3. Contrato editorial y navegación

**Propuesta:** `specs/css.md` será la fuente versionada de contenido. La generación reutilizará el parser y los metadatos de AllDoc, no un segundo catálogo escrito a mano. Antes de confirmar la forma de claves de grupo y metadatos de práctica, contrastar `guia-apuntes-herramientas.md` y `practice-sdd.md` reales. Si el parser exige una convención distinta, adaptar la muestra sin cambiar la identidad semántica. El contrato siguiente expresa el mínimo de [G].

- `# CSS` identifica el lenguaje; `##` delimita grupos; `###` delimita fichas; `####` delimita ejemplos. Cada grupo empieza con la ficha visible **Definición**. Cada ficha contiene **Clave**, **Definición**, **Búsqueda**, **Para recordar** y, si procede, **Nota**. Mantener sintaxis original en código, texto en español, terminología consistente y fuentes cercanas.
- Cada ejemplo tiene identificador estable local a la ficha, objetivo, requisitos (HTML/archivos, entorno, tamaño, soporte), código con fences etiquetados (`css`, `html`, `bash` si corresponde), y **Resultado esperado** observable. Usar una muestra completa copiable o declarar claramente qué archivos completar. Referencia a ejemplos compartidos sin duplicar los datos.
- El catálogo debe conservar tipo de ejecución por ejemplo (no solo por ficha), estado `local` o candidato/verificado, archivos, entrypoint, modo de vista, condiciones y pruebas. Son metadatos lógicos propuestos, no nombres de campos ya existentes. El estado candidato no activa el botón de práctica.
- Las fichas de error incluyen entrada inválida, efecto observable, fuente del diagnóstico (linter o comprobación del navegador), ubicación si existe y corrección; no se inventará un código de error estándar de CSS. Mantener ejemplos sin JavaScript salvo que sean de CSSOM/herramientas y etiquetarlos.
- Los colores, tamaños y rectángulos deben ser verificables con condiciones fijadas; no imponer capturas idénticas entre plataformas. En animaciones, fijar estado/tiempo; en fuentes, documentar fuente y fallback; en `:visited`, respetar restricciones de privacidad y no prometer lectura del estilo real.

### Muestra de fuente editorial

La siguiente muestra es autocontenida, sin servidor. `definicion` es la primera ficha del grupo; se muestra también la ficha `box-sizing` para validar el contrato de navegación y resultado. El campo de grupo es una convención propuesta a verificar en el punto 1.

````markdown
## Modelo de cajas

**Clave de grupo:** `modelo-cajas`

### Definición

**Clave:** `definicion`

**Definición:** Una caja CSS puede tener áreas de contenido, relleno, borde y margen. Estas áreas determinan el espacio y la geometría del elemento según el modelo de layout.

**Búsqueda:** box model, modelo de caja, content, padding, border, margin

**Para recordar:** El margen queda fuera del borde; el fondo no es una quinta área geométrica.

### box-sizing

**Clave:** `box-sizing`

**Definición:** Determina si las dimensiones declaradas incluyen el relleno y el borde (`border-box`) o se aplican al área de contenido (`content-box`).

**Búsqueda:** box-sizing, content-box, border-box, ancho total, width, modelo de cajas

**Para recordar:** El margen no se incluye en ninguno de los dos valores de `box-sizing`.

**Nota:** Comparar elementos de bloque sin transformaciones, scrollbar ni restricciones de ancho; algunos elementos de formulario tienen estilos iniciales distintos según el navegador.

#### Comparar el ancho de dos cajas

**Id de ejemplo:** `comparar-anchos`

**Objetivo:** Observar el efecto de `box-sizing` con el mismo ancho declarado.

**Requisitos:** Navegador en modo estándares; viewport de al menos 320 CSS px; HTML fijo; sin hojas externas. Abrir `index.html` localmente. Candidato a práctica integrada CSS/HTML, todavía no acreditado.

`index.html`

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Modelo de cajas</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="caja contenido">A</div>
  <div class="caja borde">B</div>
</body>
</html>
```

`styles.css`

```css
.caja {
  width: 100px;
  padding: 10px;
  border: 2px solid #24558c;
  margin: 0 0 8px;
  background-color: #dbeafe;
}
.contenido { box-sizing: content-box; }
.borde { box-sizing: border-box; }
```

**Resultado esperado:** la caja A mide 124 CSS px de ancho exterior al borde; B mide 100 CSS px. En DevTools, la medida del contenido de B es 76 CSS px. Cambiar `width: 100px` a `150px` produce 174px y 150px respectivamente. El margen inferior de 8px queda fuera de ambas medidas.

**Referencia:** https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing
````

Nota del SDD: el documento local usa `link` de forma real; una ejecución integrada puede transportar la hoja principal como texto a un documento equivalente. No etiquetar esa proyección como prueba de la semántica de carga de `link`. El ejemplo de `box-sizing` verifica la propiedad, no el mecanismo de inclusión.

### Identidad, catálogo y rutas

| Elemento | Identidad y navegación propuestas |
| --- | --- |
| Lenguaje | `css`; `/apuntes/lenguajes/css/` (portada/índice, no grupo implícito). |
| Grupo | `css/modelo-cajas`; `/apuntes/lenguajes/css/modelo-cajas/` puede redirigir a su definición si la convención de AllDoc lo requiere. |
| Primera ficha | `/apuntes/lenguajes/css/modelo-cajas/definicion/` |
| Ficha | `/apuntes/lenguajes/css/modelo-cajas/box-sizing/`; ID compuesto `css/modelo-cajas/box-sizing`. |
| Ejemplo | ID compuesto anterior + `comparar-anchos`; URL de ancla solo si el generador la soporta; no sustituye la ruta de ficha. |

- Menú: grupos contraídos en la entrada al lenguaje, salvo el grupo de una ruta activa que debe quedar expandido. Acceso directo, navegación atrás/adelante, cambio de idioma visual del sitio y favorito deben resolver la misma ficha. Títulos sin numeración; breadcrumbs Lenguajes → CSS → Modelo de cajas → box-sizing.
- Búsqueda: indexar título, clave, definición y tokens de búsqueda; comprobar puntuación en `@media`, `--color`, `:has()`, `#id`, `::before`, `.clase`, `*`, `>`, `box-sizing`, `border-box`, «modelo de cajas», «rejilla», «cuadrícula», «herencia». No perder prefijos ni confundir símbolos con sintaxis del buscador. Incorporar alias por concepto; resultados únicos por ID.
- Favoritos, recientes y borradores: un ID canónico por concepto. Si se presenta CSS desde otra sección, p. ej. desarrollo web, apuntar al mismo ID y perfil de práctica `css` (nombre provisional); los alias de ruta redirigen o enlazan al canónico. Una renominación visible no cambia claves persistidas. Si una clave debe migrar, registrar alias y probar recuperación.
- Prueba del punto 1: generar la muestra con el parser real, detectar ausencia de los dos destinos, añadirla, comprobar que las dos fichas tienen los campos obligatorios y un ejemplo, que el grupo activo se abre por enlace directo y que `border-box` devuelve la ficha correcta. Verificar que ninguna ficha de muestra habilita práctica antes de acreditarla.

## 4. Datos, archivos y proyectos

### Unidad de práctica y fixtures

CSS no requiere un dataset relacional ni una sesión de datos compartida. El documento HTML y sus recursos son la entrada. Cada ejemplo pequeño debe traer un fixture mínimo, explícito y reproducible, no HTML generado según el tema de AllDoc. CSS se edita como hoja completa; mostrar la fuente HTML de apoyo en una pestaña de solo lectura al inicio. Los ejemplos que comparen estados HTML pueden traer variantes seleccionables de fixtures controlados. La edición de HTML arbitrario se aplaza hasta acreditar un perfil conjunto HTML/CSS y una política de seguridad específica.

**Propuesta de fixtures reutilizables** (no crear un DOM universal para todos los ejemplos):

| Fixture | Estructura / datos | Casos de borde y operaciones |
| --- | --- | --- |
| `selectores-basicos` | `section#demo` con `p.aviso`, otro `p` con `span.aviso`, un enlace, lista de tres `li` y `button[disabled]`; hermanos consecutivos; IDs únicos | Compuestos frente a descendientes, atributos, `:nth-child()`, `:has()`, foco y disabled. Fijar cantidad de coincidencias por selector. |
| `cajas` | Dos `div` con clase común y variantes `contenido`/`borde`; texto A/B | Padding y bordes no nulos; margen fuera del borde; contenido largo opcional y ancho mínimo. |
| `layout` | Contenedor de tres elementos con contenido corto A/B/C; variante con palabra larga no separable; un contenedor anidado | Ejes, wrap, grid implícita, tamaños mínimos, scroll, gap, orden de DOM frente a orden visual. |
| `interfaz` | Etiqueta e input asociados, botón, checkbox, lista ordenada, tabla con encabezados y filas | Foco de teclado, checked, disabled, texto ampliado, etiquetas y estados semánticos. Sin formulario real ni datos personales. |
| `medios` | Imagen de muestra local 240×120, texto alternativo, tarjeta y título largo; variante con `dir="rtl"` | `object-fit`, proporción, ancho reducido, contenedor anidado y dirección de escritura. |
| `catalogo` | Tres artículos con título, etiqueta de categoría y descripción; navegación, controles y formulario de demostración | Texto largo, acción deshabilitada, preferencia de movimiento reducido, overflow intencional como ejercicio y posterior corrección. |

Los fixtures se versionan junto al ejemplo (clave, revisión, archivos, licencias). Las referencias al DOM de prueba pueden alimentar sugerencias de clase/ID mediante metadatos derivados de ese fixture, no de toda la página AllDoc. No usar nombres de personas, imágenes de terceros, servicios externos ni CDN como prerrequisito de prácticas ordinarias.

### Archivos y ejecución local

Estructura lógica propuesta para publicar/exportar los archivos de una práctica; los directorios físicos del repositorio se decidirán después de revisar su convención existente:

```text
css/
  modelo-cajas/box-sizing/comparar-anchos/
    index.html
    styles.css
  proyecto-integrador/catalogo/
    index.html
    styles.css
    tokens.css
    assets/
      tarjeta.svg
```

El ejemplo de cajas trae el contenido de ambos archivos en la sección 3. Para el catálogo, `index.html` contiene el documento semántico y enlaza `tokens.css` antes de `styles.css`; `tokens.css` declara los tokens en `:root`; `styles.css` contiene reglas del ejercicio, medias y container queries; `assets/tarjeta.svg` es un gráfico original estático local de 240×120 con texto alternativo en HTML. La versión inicial puede omitir la imagen en ejemplos que no la necesiten. El contenido final de los archivos se entrega al implementar el punto editorial correspondiente, no como archivos vacíos en este SDD.

Pasos para ejecutar cualquiera de los ejemplos con `link`:

1. Guardar los archivos con las rutas relativas indicadas, en UTF-8. Abrir `index.html` en un navegador moderno. Editar `styles.css` y recargar; inspeccionar con DevTools.
2. Si un ejemplo necesita HTTP (fuentes, carga de archivos, herramientas, diferencias con `file:`), desde el directorio del ejemplo, con Python 3 instalado, ejecutar `python -m http.server 8000 --bind 127.0.0.1` (o `python3` según instalación). Abrir `http://127.0.0.1:8000/` y detener con Ctrl+C. No es un servidor de compilación; solo sirve archivos propios. Si el puerto está ocupado, cambiarlo en comando y URL. Para la publicación, registrar versión de Python/navegador y resultado real de este comando cuando aplique.
3. Para impresión, abrir vista previa de impresión del navegador y comprobar ocultación de navegación y distribución; para preferencias, usar ajustes del sistema o emulación documentada en DevTools. Para webfonts, incluir archivo licenciado local y comprobar carga; no prometer exactitud tipográfica universal.

### Criterios del catálogo integrador

- Viewport 320 CSS px: una columna, sin desplazamiento horizontal no intencional; 768 CSS px: dos columnas; 1024 CSS px: tres columnas. Fijar `box-sizing`, anchos, gaps y breakpoints en el CSS de prueba; los valores son objetivos del ejercicio, no breakpoints universales.
- Las tres tarjetas siguen el mismo orden lógico en HTML y en tabulación; sus botones conservan foco visible. El texto largo se ajusta sin ocultar información necesaria. No bloquear zoom ni depender de hover para una acción.
- El tema oscuro y el movimiento reducido se comprueban con preferencia de sistema/emulación real. Un cambio de ancho del contenedor verifica `@container` por separado del viewport. Si no se admite una característica, mostrar el fallback y marcar la limitación.
- El formulario no envía ni almacena datos; la práctica integrada no permite navegación externa. En entorno local también se deja explícita la ausencia de backend.

### Persistencia y reinicio

El padre AllDoc conserva borradores de texto CSS por identidad de ejemplo y revisión del fixture (y el archivo activo si se añade multifichero). Al cambiar de ficha se guarda el borrador, no se comparte la hoja de estilos con otra práctica ni se arrastra el DOM resultante. Volver a una ficha restaura el borrador, pero no ejecuta automáticamente. Cada ejecución monta un DOM limpio y aplica el snapshot actual; el estado de scroll, focus, checked y animaciones pertenece al resultado de esa ejecución. Separar **Reiniciar resultado** (descartar frame y estado transitorio, conservar borrador) y **Restaurar ejemplo** (confirmación si hay edición, recuperar archivos originales). Si cambia la revisión editorial, conservar el borrador anterior recuperable y avisar de la nueva versión; nunca sobrescribirlo silenciosamente. Alinear persistencia con el contrato real de AllDoc.

## 5. Ejecución y alternativas de navegador

### Selección técnica

**Hecho:** la representación real de CSS requiere un documento y un motor de renderizado. Un Worker no dispone del DOM de un documento, por lo que no sustituye al navegador para esta tarea. El navegador puede descartar declaraciones inválidas sin lanzar excepción; no existe un flujo general de stderr de CSS comparable a un compilador. Las APIs CSSOM permiten obtener reglas y valores resueltos, y `CSS.supports()` comprueba soporte sintáctico de la característica, no garantiza que un layout concreto sea correcto. [W2] [T5] [T6]

**Propuesta:** usar motor nativo con vista previa en `iframe` aislado; mantener Worker para diagnóstico estático (si se incorpora), preparación de datos y validaciones que no necesiten DOM. No ejecutar CSS en el DOM anfitrión, no construir reglas por interpolación en React/MDX, no descargar un navegador ni un compilador WASM. El resultado debe derivar del CSS editado, no de una demo fija.

| Alternativa | Capacidades y límites | Coste, licencia y decisión |
| --- | --- | --- |
| `iframe` con documento controlado y hoja `style` aplicada mediante texto | Render nativo, CSS completo admitido por el motor; CSSOM e interacción real. No concede red ni JavaScript arbitrario. `@import`/URL necesitan tratamiento específico. | Preferida; sin runtime compilador distribuido. Coste de nuevo documento/render, medir tiempo y memoria. Licencia del navegador no implica redistribuirlo. CSP propia del frame. [T1] [T3] |
| `iframe` con `CSSStyleSheet.replaceSync()` y `adoptedStyleSheets` | Alternativa de aplicación de hoja construida; `replaceSync()` elimina `@import`, por lo que no reproduce todas las formas de carga. No sustituye el aislamiento del frame. | Sin dependencia nueva; verificar soporte y semántica por navegador. Reserva técnica, no opción por defecto. [T2] |
| Shadow DOM en página AllDoc | Encapsula parte de estilos, pero no es frontera de seguridad, comparte documento y recursos y no reproduce un viewport separado. | Descartado para práctica libre; válido para demos fijas de componentes, no para la sesión CSS. |
| Parser/linter JS en Worker (candidato CSSTree) | Parseo, AST y validación de valores según su gramática/datos; no calcula estilos, render ni soporte completo del motor. | Dependencia opcional con licencia MIT según repositorio; fijar versión y transitive dependencies, medir bytes y carga diferida; contrastar gramática reciente. No sustituye el motor. [T8] |
| Entorno del lector (navegador + DevTools) | HTML, CSS, carga relativa, impresión, dispositivos, fuentes, JS para CSSOM si se requiere. | Sin dependencia obligatoria salvo navegador; HTTP local opcional. Mantener como alternativa general. |

El render se ejecuta en el motor y versión del usuario; no se asignará un número fijo a «CSS runtime». Se documentan versiones reales de los navegadores probados y las de cualquier dependencia instalada. No se necesita COOP/COEP, SharedArrayBuffer, `wasm-unsafe-eval` ni `unsafe-eval` por CSS nativo; si otro perfil ya los usa, no modificar globalmente su configuración. Mantener recursos estáticos separados según [G].

### Matriz de práctica por familia

Ninguna familia cuenta todavía con evidencia real en AllDoc. En todas las filas candidatas, la acción inicial es **Ejecutar en tu entorno**; solo tras la prueba técnica y la cobertura de la familia pasa a **Probar este ejemplo**. La evidencia del proveedor no equivale a validación del producto.

| Familia | Requisitos y entorno | Evidencia / acción propuesta | Pendiente para acreditar |
| --- | --- | --- | --- |
| Reglas, selectores, cascada, colores, cajas, fuentes del sistema | HTML fijo y CSS completo; motor nativo | Candidato iframe | Edición cambia `getComputedStyle()` o geometría; error recuperable; red bloqueada. |
| `style` / `link` / atributo `style` / `@import` | Local: documento y archivos reales | Local; `style`/atributo con fixtures específicos podría acreditarse; `link` e import no se simulan como si fueran reales | Probar carga, orden, URL relativa y seguridad; si no hay virtualización fiel, conservar local. |
| Flex, Grid, posición, overflow, lógica y dimensiones | Fixtures y tamaño fijo | Candidato iframe | Rectángulos, scroll, ejes, valores editados y soporte; cada variante reciente por separado. |
| Hover, foco, checked, disabled, pseudoelementos, listas y formularios | HTML interactivo fijo; teclado/puntero | Candidato iframe | Prueba manual/automática de eventos; `:visited` no se inspecciona como color real. |
| Media queries de ancho y container queries | Viewport interno redimensionable y fixture con contenedor | Candidato iframe | Medir ancho real del documento; cambiar ancho del frame y luego el del contenedor de forma independiente. |
| Preferencias, orientación física, color, impresión y modos de entrada | Dispositivo, ajustes del sistema o emulación DevTools | Local hasta prueba fiel; preferencias reales pueden observarse dentro del frame sin prometer emulador | Verificar con `matchMedia`, impresión y dispositivo real/emulado según caso; no falsificar media features con CSS. |
| Fondos, imágenes y fuentes | Archivos locales, licencia; URLs relativas reales cuando correspondan | Candidato solo con assets empaquetados, variante remota/import local | Demostrar resolución de recursos, `document.fonts.ready`, límites, ausencia de tráfico después de preparación. |
| Animaciones, transiciones, filtros y recortes | Motor nativo, estado y tiempo fijados | Candidato iframe | Pruebas por estado/tiempo, memoria, cancelación y movimiento reducido; no capturar animación aleatoria. |
| CSSOM y estilos de DOM vía JavaScript | JS de usuario o DevTools | Local; inspección controlada de CSSOM sí puede ofrecerse en integrado | No ampliar permisos del perfil CSS para ejecutar JS de usuario. Coordinar perfil JS. |
| Proyecto multifichero / `@font-face` con archivos | Archivos de referencia y navegador; HTTP local si necesario | Local inicialmente | Exportar todos los archivos y demostrar semántica de carga antes de integrar. |
| Novedades y propiedades con soporte desigual | Motor y feature concretos, fallback si existe | Local o lectura; activar por ejemplo/motor tras evidencia | Compatibilidad de cada sintaxis, valores, seguridad y resultado real. |
| Sass, frameworks, CDN o servicios | Herramientas adicionales | Fuera del alcance de práctica CSS pura; enlace a su propia sección | Si se documenta un puente, registrar versiones y pasos en el perfil adecuado. |

### Arquitectura de aislamiento propuesta

```text
AllDoc (Pages) — React / CodeMirror / borradores / catálogo
    ├─ Worker de preparación/diagnóstico (sin DOM; terminable)
    └─ canal de mensajes acotado y versionado
        └─ iframe sandbox — runner confiable en origen de práctica
            ├─ DOM de fixture validado y construido por el runner
            ├─ style.textContent = snapshot CSS (sin interpolar HTML)
            └─ render nativo + comprobaciones CSSOM/rectángulos

Workers Static Assets — runner estático versionado y dependencias bajo demanda
```

**Diseño y requisitos de seguridad:**

- `iframe` con `sandbox="allow-scripts"` exclusivamente para el código propio del runner; sin `allow-same-origin`, `allow-top-navigation`, `allow-forms`, `allow-popups` ni descargas. El origen del documento se vuelve opaco. Servir el runner desde origen de práctica separado, sin credenciales ni secretos, con `referrerpolicy="no-referrer"`. No insertar CSS del alumno mediante `innerHTML`, `srcdoc` interpolado, `eval` o etiquetas de script. El HTML de fixture se define como estructura conocida y construye con APIs DOM y `textContent`; el texto HTML mostrado es una representación del fixture. Validar lista de elementos y atributos; no permitir scripts, event handlers, `iframe`, `object`, `embed`, `meta refresh`, `base`, enlaces de navegación externa, acciones ni URLs no autorizadas. Las prácticas de carga de archivos se mantienen locales hasta acreditarlas. [T1]
- CSP de referencia del documento runner, no de la app: `default-src 'none'; script-src 'sha256-<hash-del-bootstrap>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors https://<origen-alldoc>`. Los placeholders se sustituyen en despliegue; preferir un bootstrap inline de hash calculado sobre artefacto real, sin eval. `style-src 'unsafe-inline'` se limita al documento aislado para permitir estilos de práctica; no relajar CSP de AllDoc. Los assets permitidos se empaquetan como datos acotados, con MIME y procedencia aprobados; no se permite carga de URL remota, incluso si el CSS la solicita. En primera fase se puede usar `img-src 'none'; font-src 'none'` hasta acreditar recursos. La política se entrega en cabecera HTTP; `frame-ancestors` se configura allí, no en meta. CSP de la app solo autoriza el origen exacto de práctica en `frame-src`; revisar CORS, MIME, `worker-src`, cache y políticas existentes antes de integrar. [T3]
- El Worker no procesa código ejecutable del usuario. Reutilizar el loader/Worker actual si es compatible; la URL del constructor Worker y su origen se comprueban en el despliegue real. Los paquetes y datos de gramática se sirven versionados; no asumir que un Worker cross-origin se puede crear directamente ni abrir `blob:` globalmente. Fijar permisos mínimos; si el linter no se carga, seguir mostrando resultado nativo y aviso, sin fingir diagnóstico.
- Canal: padre crea un `sessionId` impredecible y `runId` por ejecución; envía init a `iframe.contentWindow` exacto y transfiere un `MessagePort` dedicado cuando el runner esté preparado. En iframe de origen opaco `postMessage` inicial puede requerir `targetOrigin="*"`; usarlo solo para ese frame conocido, sin datos sensibles. El runner valida `event.source === parent`, origen de padre permitido y formato de init; el padre, source exacto, origen esperado `null` para el sandbox y correlación de sesión. `null` no autentica por sí solo. Después usar el puerto privado, cerrar al desmontar; rechazar mensajes no previstos y revisiones/IDs viejos, campos adicionales y tamaños excesivos. No ejecutar comandos arbitrarios recibidos. [T4]
- El texto CSS no es una barrera de seguridad: puede solicitar recursos vía `url()`, `@import`, `@font-face`, `cursor`, imágenes, etc. CSP bloquea destinos no autorizados incluso si el parser desconoce sintaxis; los fixtures sin secretos y el origen opaco reducen exposición. Probar también navegación, llamadas de red, acceso al padre, interferencia de selectores globales y recursos de tamaño elevado. No confiar en regex para sanitizar CSS ni en CORS como sustituto del sandbox.
- Para reejecutar sin red después de preparar recursos, el punto técnico debe demostrar que el documento runner ya cargado puede recibir nuevos snapshots, reemplazar DOM/hoja y liberar estado sin navegar a una URL nueva. Si destruir y recrear frame requiere una navegación, acreditar una copia local segura y compatible con CSP/origen o marcar el reinicio tras cancelación como dependiente de recarga; no afirmar soporte offline de recarga completa del sitio. El caso obligatorio es volver a ejecutar en la sesión preparada con red bloqueada.
- Límites iniciales propuestos (medir y ajustar): 64 KiB de CSS UTF-8, fixture de hasta 300 nodos, 1 MiB de recursos locales decodificados por ejemplo, 100 diagnósticos de hasta 512 caracteres, 64 KiB de telemetría por ejecución, 3 s de espera de aplicación/medición y 5 s de preparación en condiciones de referencia. Un límite excedido debe producir estado explícito, no recortar silenciosamente CSS. Limitar viewport a 280–1600 CSS px (scroll interno del panel si se requiere; 320, 768 y 1024 son presets iniciales), acotar reintentos. No garantizar un hard timeout de render: un frame puede compartir proceso/hilo y una pintura/layout patológico puede bloquear la UI. Cancelar Worker con `terminate()`, cerrar sesión/puerto y desmontar frame cuando el control vuelva al anfitrión; medir escenarios de carga y bloquear habilitación si no se logra una recuperación aceptable. No prometer preemption de CSS nativo.

### Prueba técnica acotada (spike)

Montar un fixture de dos cajas o un párrafo, sin archivos remotos y con el runner estático real. Escribir pruebas rojas antes de añadir el adaptador. Probar en el entorno servido de desarrollo y en staging con los dos orígenes de AllDoc. Para cada motor, registrar versión exacta, SO, CPU/memoria del dispositivo de prueba, URL/orígenes sin datos sensibles, CSP efectiva, dependencias y hashes del build.

| Prueba | Entrada y comprobación | Evidencia de aceptación pendiente |
| --- | --- | --- |
| Motor real | Fixture con `.demo { color: rgb(0 0 255); width: 100px; }`; ejecutar | Vista renderizada y valor de color normalizado RGB(0,0,255), ancho 100px en caja sin padding/borde. |
| Edición | Cambiar a `color: rgb(255 0 0); width: 160px;` y ejecutar manualmente | Color y ancho realmente cambian a rojo/160px; resultado lleva nueva revisión. No hardcodear mediciones. |
| Error real | `.demo { color: blue; width: potato; }` | `CSS.supports('width','potato') === false`, la declaración inválida no aparece como ancho válido en CSSOM; color sigue azul y width no conserva 160px. Diagnóstico propio derivado del chequeo, indicando fuente, sin inventar excepción nativa. Si se añade linter, obtener ubicación real y mensaje de la versión elegida; corregir a `width: 120px` y comprobar recuperación. |
| Reejecución sin red | Tras cargar runner, parser y fixture, bloquear red desde herramientas/automatización y editar CSS | Nuevo snapshot renderiza y emite resultado real sin llamadas externas ni compilación servidor. Registrar tráfico y capturas/valores. |
| Aislamiento | CSS con `html`, `body`, `*`, URL e importación remotas hacia endpoint de prueba controlado; fixture hostil de prueba | Estilos anfitrión intactos, sin peticiones externas, sin lectura/escritura del padre ni navegación, sin ejecución de HTML/JS inyectado, mensajes inválidos rechazados. |
| Capacidad y recuperación | CSS/fixture excede límites; desconexión de Worker; múltiples ejecuciones/cancelación | Error definido, borrador conservado; respuesta tardía ignorada; nuevas sesiones funcionan bajo condiciones acreditadas. Registrar limitaciones del frame. |
| Medición | Carga fría y caliente, 5 repeticiones por motor, 20 ejecuciones de fixture representativo y cambio de ficha | Bytes transferidos y sin comprimir de runner/Worker/paquetes, mediana y máximo preparación y aplicación, memoria disponible/medible y método, número de frames/Workers vivos tras desmontar. Comparar presupuesto inicial, no inventar mediciones. |

El spike se cierra solo si los cuatro primeros casos y el aislamiento pasan en los motores destinados al botón; si algún motor falla, restringir esa familia a local en ese motor o mantener todo local hasta resolver la política de soporte. La inspección visual no basta. El diagnóstico de CSSOM y del linter se etiquetan por separado; CSS válido no implica que el selector coincida ni que una regla gane la cascada.

## 6. Integración con el editor de AllDoc

### Experiencia y estados

El panel contextual se reutiliza. En una ficha acreditada, **Probar este ejemplo** prepara los archivos y abre el panel sin ejecutar. Si hay borrador previo, recuperarlo; ofrecer restauración explícita. El usuario edita CSS con CodeMirror y pulsa **Ejecutar** o el atajo general de práctica (el atajo exacto debe corresponder al perfil existente). Ambos aplican la hoja completa, no una selección: una declaración aislada no tiene necesariamente sentido sin selector y contexto de cascada. Para ejemplos multifichero acreditados, la unidad será el conjunto de archivos del snapshot. Cambiar de perfil guarda borrador, cancela o invalida la sesión y desmonta runner/Worker; las prácticas de SQL y Rust no cambian de contrato.

**Editor → Resultado**:

- Editor: pestaña CSS editable; pestaña HTML de apoyo de solo lectura (o variante controlada); indicar archivos y requisitos. No añadir panel **Datos** porque no existe dataset; mostrar «HTML de prueba» y recursos asociados como contexto. Mantener el texto original en fences copiable aunque el botón no esté habilitado.
- Resultado: viewport real del `iframe` (ancho en CSS px, presets y redimensionado), resultado visual interactivo, nombre del motor/navegador y versión cuando se pueda obtener con fiabilidad (si no, registrar dato en evidencia de prueba y mostrar navegador reportado, no inferir versión exacta del motor). Mostrar revisión de ejecución, dimensiones internas y estado. Inspección opcional controlada de elementos de fixture: propiedades resueltas y geometría, no un DevTools completo. `getComputedStyle()` devuelve valores resueltos, no siempre computados puros. [T6]
- Diagnósticos: separar errores de preparación/transporte, advertencias de seguridad o compatibilidad, errores de parseo/validación estática, y comprobaciones del motor. Incluir archivo, línea/columna y rango cuando la herramienta los proporcione; no inventar ubicaciones de CSSOM. No confundir «sin avisos» con CSS correcto. El navegador puede ignorar CSS inválido mientras muestra el resto; permitir resultado parcial con avisos.
- Estados: `idle`, `preparing`, `ready`, `running`, `rendered`, `rendered-with-warnings`, `error`, `cancelled` (nombres propuestos). Editar después de ejecutar marca el resultado «desactualizado» sin cambiarlo; redimensionar la vista puede recalcular el layout nativo del mismo snapshot sin aplicar borrador no ejecutado. Cambio de ejemplo no ejecuta. Reintentar preparación/cancelar no pierde borrador. Un único run activo, último resultado válido identificado y sin aceptar mensajes obsoletos.

### Autocompletado y diagnóstico

Candidato: paquete `@codemirror/lang-css` para soporte de lenguaje, resaltado y completado contextual en CodeMirror 6 si la versión instalada es compatible. El repositorio consultado documenta soporte CSS y licencia MIT; fijar versión exacta según lockfile y comprobar API real. [T7] Complementar con fuentes de propiedades, valores, selectores, funciones y reglas `@` de los datos de gramática que se versionen (sin extraer toda MDN en tiempo de ejecución). Sugerir clases e IDs del fixture y variables `--*` detectadas en el texto, limitadas al contexto léxico; no declarar que una variable existe en toda rama de cascada ni que un valor sugerido es soportado universalmente. `CSS.supports()` en el runner puede marcar soporte de un par propiedad/valor, no reemplaza validación de toda la hoja. [T5]

Pruebas mínimas: `dis` → `display` en posición de propiedad; después de `display:` sugerir `flex`, `grid` y otros valores verificados; `.avi` → `.aviso` si está en HTML; `var(--ac` → `var(--accent)` con cierre no duplicado; `@med` → `@media`; no insertar propiedad en comentario ni sustituir texto fuera del rango; selección y Escape conservan foco. Si la fuente de datos aún no conoce una propiedad moderna, evitar marcarla como error definitivo sin contrastar motor. El linter opcional debe trabajar sobre revisión exacta en Worker, con cancelación y límites; no bloquear render por una advertencia estática no concluyente.

### Contrato lógico de mensajes y resultados

Modelo conceptual TypeScript a adaptar al contrato real del panel; no es código de implementación aprobado:

```ts
type CssRun = {
  protocol: 1;
  sessionId: string;
  runId: string;
  revision: number;
  fixtureId: string;
  css: string;
  viewport: { width: number; height: number };
};
type CssDiagnostic = {
  source: 'parser' | 'browser-check' | 'security' | 'runtime';
  severity: 'info' | 'warning' | 'error';
  message: string;
  file?: string;
  from?: number; // offsets UTF-16, validar respecto al snapshot
  to?: number;
};
type CssRunResult = {
  protocol: 1;
  sessionId: string;
  runId: string;
  revision: number;
  status: 'rendered' | 'rendered-with-warnings' | 'error' | 'cancelled';
  viewport: { width: number; height: number };
  diagnostics: CssDiagnostic[];
  observations: Record<string, string | number | boolean>;
};
```

El runner solo devuelve observaciones de una lista de sondas permitidas definidas por la ficha, nunca HTML arbitrario para montar en AllDoc. El canal debe validar tipo/longitud, números finitos, cotas, fixture conocido y revisión. El catálogo no es un canal para transmitir código ejecutable; el CSS permanece texto. Cada medición espera un frame de renderizado y, si aplica, fuentes/assets preparados; registrar timeout y no suponer que un `requestAnimationFrame` basta para animaciones o fuentes. Acreditar interacción real dentro del frame; soporte de `:focus-visible` se verifica por teclado, no por estilos artificiales.

### Carga y experiencia multiplataforma

- Importación diferida del perfil CSS, CodeMirror, parser y runner: visitar el artículo o buscador no descarga práctica. Mantener caché de módulos estáticos por versión y revisar tamaño comprimido. Desmontar recursos al cambiar de contexto; preservar los del perfil activo según contrato existente. No romper perfiles ya implementados.
- Panel con editor y resultado en secciones accesibles, etiquetas claras, estado anunciado sin repetición, foco de vuelta al botón de origen al cerrar, atajo de ejecución documentado y cancelación accesible; la vista previa tiene `title` y una salida de foco predecible. A 320/375 CSS px, no forzar scroll horizontal de toda la app; usar pestañas/stack vertical y scroll propio del resultado. Verificar teclado físico, táctil, teclado virtual, rotación y resize del panel. Distinguir tamaño del panel y ancho CSS interno.
- Revisión de privacidad: ni CSS, ni HTML, ni diagnóstico ni borrador se envían al servidor para ejecutar o analizar. Si existe telemetría de rendimiento en el producto, no incluir texto del usuario ni datos del fixture y respetar política existente. La publicación de archivos estáticos no constituye backend de ejecución.

## 7. Secuencia de entregas y TDD

Cada punto es una entrega independiente, se implementa únicamente cuando el usuario lo pida. La parte editorial avanza con alternativa local aunque el spike esté bloqueado. Los números definen orden y dependencias, no fechas de compromiso. Las pruebas que se describen son criterios futuros; todavía no se han ejecutado contra el repositorio.

| Punto | Entregable y alcance | Dependencias | Prueba roja funcional | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Acordar inventario, árbol, claves y contrato. Ficha piloto de sección 3 en `specs/css.md`; integración mínima de generación/catálogo sin publicar rutas vacías | Guía, fuentes y acceso a repositorio | El parser/catálogo no produce la definición y ficha `box-sizing`; búsqueda de `border-box` no encuentra la ficha | Verificar campos, ejemplo, rutas, menú activo, enlace directo, búsqueda y ausencia de botón no acreditado. Guardar salida del parser y prueba roja/verde. |
| 2 | Bloque A: fundamentos, selectores, cascada, valores/unidades | 1 | Faltan fichas de `:has()`, `@layer` y `%`; búsqueda por tokens falla; ejemplo de error no define efecto | Todas las fichas de esos grupos, variantes y resultados locales; ejercicios de selectores y cascada comprobados en motores elegidos. |
| 3 | Completar A: colores, cajas, dimensiones y flujo | 2 | No existe comparación `display: none` / `visibility: hidden`, o fixture no discrimina border-box | Pruebas de geometría 124/100px y edición 174/150px; diferencias de visibilidad y correcciones de apuntes verificadas. |
| 4 | Bloque B: tipografía, fondos, bordes y desbordamiento | 3 | Ejemplos sin recurso declarado, sin fallback o sin resultado de overflow | Fichas y archivos completos, verificación local de imagen, ancho, scroll y fuentes; compatibilidad anotada por variante. |
| 5 | Bloque B: posicionamiento, Flexbox, Grid, alineación y flotantes/columnas | 3–4 | Caso de flex no distribuye tamaños o falta ficha de grid implícita; menú no indexa propiedades compartidas | Pruebas de rectángulos, ejes, track sizing, sticky y gap; claves únicas y enlaces entre grupos. |
| 6 | Spike de motor nativo, aislamiento y diagnóstico; prueba técnica de sección 5 | 1, 3; puede realizarse en paralelo con 4–5 | No hay resultado real de CSS editado ni diagnóstico/ejecución offline; peticiones hostiles no están acotadas | Evidencia por motor de edición, error recuperable, red bloqueada, seguridad, bytes, tiempos y límites. Decisión go/no-go por familia. Sin publicar CTA todavía. |
| 7 | Integrar perfil CSS y panel: carga diferida, editor, ejecución de hoja completa, iframe, revisión, cancelación y borrador | 6 aprobado para familia base | Probar prepara pero no permite aplicar una edición, o resultado viejo gana; cambio de ficha pierde borrador | Pruebas reales de botón/atajo, estados, persistencia, reinicio, rutas y teclado; regresiones SQL/Rust y otros perfiles; activar CTA solo en casos acreditados. |
| 8 | Ampliar práctica de A/B: selectores, cajas, tipografía, layout y estados HTML fijos; autocompletado y diagnóstico contextual | 5, 7 | Sugerencia sustituye rango incorrecto o ejecución no coincide con fixture; interacción no verificable | Pruebas por familia, soporte real, completado y diagnósticos con fuente; actualizar matriz de CTA y manifest de fixtures. |
| 9 | Bloque C: propiedades personalizadas, funciones y propiedades lógicas | 5; 7 solo para práctica integrada | Falta fallback de `var()`, resultado de `calc()` o cambio rtl/ltr | Contenido local, pruebas de resultado por sintaxis; ampliar CTA donde 6–8 acrediten la familia. |
| 10 | Bloque C: responsive, interfaz y accesibilidad | 9 | Frame no cambia media query a 320/768, foco invisible o controles inaccesibles | Pruebas de viewport real, container query separada, teclado, zoom, rotación, preferencias; mantener local donde emulación no sea fiel. |
| 11 | Bloque C: transformaciones y animaciones | 10 | Prueba depende de sleep variable o movimiento reducido no tiene alternativa | Verificar geometría, estado temporal determinista, reduced motion, cancelación y ausencia de fuga de sesiones. |
| 12 | Bloque D: efectos y organización/depuración | 11 | No se distingue recorte de layout o error estático de resultado del navegador | Publicar fichas de composición y diagnóstico, medir casos intensivos; documentar limitaciones de CSSOM y linter. |
| 13 | Recursos locales y multifichero: completar proyecto de catálogo; opción integrada solo si se acredita | 10–12; 7 si se integra | Falta archivo exportado, URL relativa incorrecta o catálogo desborda a 320px | Proyecto local ejecutado, archivos y licencias, checks de 320/768/1024; si se integra, pruebas offline y seguridad de assets/orden de archivos reales. Si no se acredita, CTA local y limitación explícita. |
| 14 | Evolución y revisión de compatibilidad de novedades (grupo condicionado) | 12, 13 | Una sintaxis no verificada aparece como compatible universal o con CTA activo | Cada ficha tiene especificación, estado y versión de soporte; publicar solo fichas respaldadas, resto en backlog del SDD, con fallback o entorno definido. |
| 15 | Cierre transversal de CSS y evidencia de despliegue | 1–14 (los candidatos no acreditados pueden cerrar como locales) | Fallo funcional detectado en enlaces, persistencia, aislamiento, regresión de perfil o build | Matriz de alcance final, rutas y búsqueda completas para fichas publicadas, checks de tipo, pruebas, build Docusaurus y staging Cloudflare Pages/Workers, pruebas de UI por motor y ancho, evidencia de casos locales y pendientes expresos. |

### Protocolo de pruebas y evidencias

1. Antes de cada cambio, escribir o ampliar la prueba que falla por el comportamiento previsto. Ejecutar y guardar salida roja con versión y comando. No considerar una instalación rota o dependencia ausente una prueba roja funcional: registrarlo como bloqueo y repetir después.
2. Aplicar el cambio mínimo y conservar la misma afirmación en verde. Refactorizar sin debilitar pruebas. Los scripts exactos del repositorio se obtendrán de `package.json`, configuración de CI y lockfile en el punto 1; no se inventan comandos existentes. Para un proyecto local, usar pasos de sección 4 y registrar versión del navegador y servidor local si aplica.
3. Pruebas de contenido: parser, jerarquía, campos, claves y rutas únicas; títulos sin número; primera ficha Definición; ejemplos con objetivos/requisitos/resultados y archivos existentes; enlaces válidos; Markdown/MDX no ejecuta snippets; búsqueda por símbolos y alias. Las referencias a rutas futuras no se convierten en enlaces rotos.
4. Pruebas unitarias del perfil: validación de protocolo, límites, correlación/revisión, estado de borradores, autocompletado con rango, clasificación de soporte/diagnóstico, fallback a local. Pruebas de integración con motor real (no solo mocks): medir CSSOM/geometría normalizada, efectos reales al editar, estados, CSS inválido, recursos y offline. Usar Chromium/Firefox/WebKit en automatización si el stack disponible lo admite; WebKit automatizado no reemplaza prueba de Safari real cuando se promete Safari/iOS. Capturas como evidencia complementaria, con tolerancias de geometría (p. ej. ±0.5 CSS px si hay redondeo) y sin igualdad de raster universal.
5. Aislamiento y despliegue: verificar cabeceras reales de ambos orígenes, CSP de frame y app, permisos, solicitudes bloqueadas, fuentes, rutas estáticas, cache/versionado, límites, mensajes cruzados/obsoletos y recuperación; pruebas con red deshabilitada tras preparación. Revisar presupuesto de carga, lazy loading y memoria/recursos vivos. Comprobar staging real, no solo localhost.
6. Regresión: perfiles existentes (SQL, Rust y demás), menú, búsqueda, favoritos, recientes, panel contextual, compilación TS, lint si existe y build. UI escritorio, 320/375px, tablet y móvil; foco, teclado, scroll, rotación y recuperación. Ejecutar pruebas a cada cambio relevante, no relegarlas todas al último punto.

Propuesta de evidencia versionada por entrega: `verification/css-point-<n>.md`, adaptada a la convención real de AllDoc. Debe contener commit o revisión, fecha, entorno, versiones, pasos/comandos reales, prueba roja, prueba verde, resultados esperados y observados separados, archivos/capturas/logs de evidencia, fallos, cobertura por familia/motor, decisión de habilitar o no, y pendientes. Para páginas no disponibles o herramientas no instaladas, indicar el bloqueo. No presentar planes, capturas ilustrativas ni valores de referencia como ejecuciones reales.

## 8. Decisiones pendientes y referencias

### Decisiones y evidencia requerida

| Decisión abierta | Propuesta actual | Evidencia que la resuelve | Impacto |
| --- | --- | --- | --- |
| Alcance de 29 grupos / 282 fichas | Cuatro bloques; separar conceptos frecuentes; novedades condicionadas | Revisión del árbol por el responsable; revisar duplicados con HTML y otras áreas | 1–5, 9–15 |
| Convenciones de parser, rutas, manifest y panel | Reutilizar las existentes; claves compuestas propuestas | Inspección de `specs`, generador, guía editorial, contratos y ejemplos SQL/Rust reales | 1, 7 |
| Navegadores mínimos / política Baseline | Matriz Chromium, Firefox, Safari y móviles; feature detection y prueba real | Política del proyecto y versiones/dispositivos probados; acceso a referencias de compatibilidad por ficha | 2–15 |
| Runner de origen separado y Worker | Frame opaco para DOM, Worker opcional para parseo/diagnóstico | Spike en staging, CSP, aislamiento, mensajería, cargas y recuperación | 6–8, 13 |
| Linter y fuente de completado | CodeMirror CSS + datos de fixture; CSSTree opcional | Revisar lockfile, licencias, tamaño, gramática, ubicaciones, falsos positivos y comparación con CSSOM | 6, 8 |
| HTML editable / perfil HTML-CSS | HTML fijo visible en MVP; sin JS de usuario | Contrato conjunto de práctica, fixtures estructurados y pruebas de seguridad; revisión de integración HTML | 7–8, 13 |
| Archivos, importaciones, fuentes | Local primero, assets empaquetados tras prueba | Semántica real de URL relativa, orden, licencia y red bloqueada; no simular `@import` | 4, 13 |
| Presupuestos y cancelación | Límites iniciales de sección 5; sin hard timeout garantizado | Mediciones reales de rendimiento y memoria, carga patológica y capacidad de recuperación | 6, 7, 12, 15 |
| Novedades | Inventario explícito sin prometer compatibilidad ni publicación inmediata | Estado de módulo W3C, MDN/BCD, soporte nativo y test por feature | 14 |
| Referencia Freeditorial | Solo página descriptiva consultada | Obtener ejemplar/edición y revisar capítulo CSS si se desea incorporar | No bloquea núcleo; posible ampliación D |

### Referencias utilizadas

Fecha de consulta de páginas web: 29-11-2026. Los índices web son documentos vivos sin edición fija identificada en esta consulta. Se consultaron sus índices y páginas de entrada para diseñar alcance; la redacción de cada ficha exigirá abrir la referencia técnica de esa característica. Las referencias a documentos adjuntos incluyen página física del PDF (numeración visible y página PDF coinciden en el capítulo CSS consultado; el índice tiene un desfase respecto a esos números). Los ejemplos y textos de AllDoc se redactarán de forma original; respetar atribución y licencias en caso de reutilizar contenido. No se realizó un crawl exhaustivo, no se copian ejercicios ni imágenes del material docente.

**Material del proyecto (principal)**

- [G] `guia-sdd-lenguajes.md`, adjunto, sin edición explícita. Ocho secciones, arquitectura y proceso TDD; fuente de los requisitos de AllDoc.
- [A1] Miguel Angel Ortuño Pérez, *Programación Web: HTML, CSS, JavaScript. Apuntes para el alumno*, URJC, abril de 2026, CC BY-SA 4.0. Archivo `programacion-web-html-css-javascript (1).pdf`. Capítulo 2 (pp. PDF 36–54), capítulo 3 (55–69) como contexto. El capítulo CSS acredita a Javier Eguiluz/uniwebsidad.com y material de Jesús M. González-Barahona y Gregorio Robles. Base de los grupos iniciales y correcciones del inventario.
- [A2] Pedro Prieto, [Diseño de Interfaces Web — unidades didácticas](https://interfacesweb.github.io/unidades/) y [Unidad 2 — Estilos](https://interfacesweb.github.io/unidades/02-estilos/index.html), CC BY-SA 4.0. Organización de estilos, layout, formularios y diseño adaptativo; índice, no verificación exhaustiva de cada lección.
- [A3] [Estructura con CSS — índice](https://es.learnlayout.com/toc), traducción de Isaac Durazo, sin edición indicada. Flujo, cajas, posicionamiento, float/clear y layouts históricos, además de Flexbox y media queries.
- [M1] [MDN CSS (español)](https://developer.mozilla.org/es/docs/Web/CSS). Referencia general de sintaxis, propiedades, módulos y compatibilidad. Consultar referencia en inglés cuando la traducción no esté actualizada; no asumir que todos los artículos del índice se han revisado.
- [A4] [web.dev — Learn CSS](https://web.dev/learn/css/welcome?hl=es). Guía de cobertura moderna de fundamentos, layout, efectos y movimiento; no norma del lenguaje.
- [A5] [web.dev — Learn Responsive Design](https://web.dev/learn/design/welcome?hl=es). Diseño adaptable, preferencias, imágenes, internacionalización e interacción.
- [A6] [LenguajeCSS.com](https://lenguajecss.com/css/). Índice en español de 11 bloques, útil para detectar huecos en lógica CSS, color, interfaz, efectos y características recientes; no demuestra compatibilidad por sí solo.
- [A7] [Freeditorial — El gran libro del diseño web](https://freeditorial.com/es/books/el-gran-libro-del-diseno-web). La URL suministrada lleva a una ficha descriptiva fechada 26-08-2026; no se consultó el libro ni se verificó su edición. No sustenta afirmaciones técnicas.
- `fuentes-para-hacer-crawl-y-scrap.txt`: adjunto que enumera A2, A3, M1, A7, A4, A5 y A6; se visitaron las siete URLs, pero no se realizó extracción masiva de sitios.

**Especificaciones y compatibilidad (contraste técnico)**

[W1]: https://www.w3.org/TR/2025/NOTE-css-2025-20250918/ "CSS Snapshot 2025"
[W2]: https://www.w3.org/TR/css-syntax-3/ "CSS Syntax Module Level 3"
[W3]: https://www.w3.org/TR/2022/CR-css-cascade-5-20220113/ "CSS Cascading and Inheritance Level 5"
[W4]: https://www.w3.org/TR/2024/WD-css-values-4-20240312/ "CSS Values and Units Level 4"

- W1 — [CSS Snapshot 2025][W1], W3C Group Note, 18-09-2025. Modelo modular y corte documental.
- W2 — [CSS Syntax Module Level 3][W2], Candidate Recommendation Draft, 01-10-2026 en la versión consultada. Estructura y recuperación del parser; su estatus de borrador no equivale a soporte universal.
- W3 — [CSS Cascading and Inheritance Level 5][W3], Candidate Recommendation Snapshot, 13-01-2022. Cascada, capas y valores.
- W4 — [CSS Values and Units Level 4][W4], Working Draft, 12-03-2024. Tipos de valor, clasificación de unidades y funciones; verificar módulos posteriores y soporte antes de acreditar novedades.
- [B1] [web.dev Baseline](https://web.dev/baseline). Señal de disponibilidad interoperable; combinar con compatibilidad MDN y pruebas por navegador. Para módulos concretos de Grid, Flexbox, Selectors, Color, Media Queries, Containment y demás, usar los enlaces normativos de W1/M1 y registrar versión en la ficha correspondiente. No se afirma revisión de todos ellos en este SDD.

**Referencias técnicas de la práctica (suplementarias)**

- [T1] [MDN — iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe). Sandbox y separación de orígenes.
- [T2] [MDN — CSSStyleSheet.replaceSync()](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/replaceSync). Candidato de hojas construidas y limitación de `@import`.
- [T3] [MDN — Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy). Directivas CSP del runner; los valores concretos del SDD son propuesta a probar.
- [T4] [MDN — Window.postMessage()](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage). Mensajería cross-origin y verificación de origen/source.
- [T5] [MDN — CSS.supports()](https://developer.mozilla.org/en-US/docs/Web/API/CSS/supports_static). Comprobaciones de soporte.
- [T6] [MDN — getComputedStyle()](https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle). Inspección de valores resueltos.
- [T7] [CodeMirror lang-css](https://github.com/codemirror/lang-css), repositorio del paquete, licencia MIT. La referencia general `codemirror.net/docs/ref/` devolvió 403 en la consulta; se usó el repositorio como sustituto. Versión a fijar desde el lockfile en la implementación.
- [T8] [CSSTree](https://github.com/csstree/csstree), repositorio del parser/lexer, licencia MIT. Candidato de validación estática, versión y cobertura pendientes.

**Documentos internos citados por la guía, no inspeccionados:** `sql-sdd.md`, `rust-sdd.md`, `verification/rust-point-6.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`. Se conserva lo que [G] describe de ellos; no se da por comprobada ninguna API, ruta física o implementación del repositorio a partir de esos nombres. Deben revisarse en el punto 1 y antes del spike.

### Estado de verificación al entregar este SDD

Se leyeron la guía, el capítulo CSS de los apuntes (incluidas figuras de regla, caja y visibilidad), el material de Bootstrap relevante para delimitar CSS, las siete páginas del listado y referencias técnicas complementarias. El archivo contiene el diseño, inventario y criterios de aceptación; no se ha implementado el perfil, no se ha ejecutado el navegador contra AllDoc, no se han medido artefactos ni se han probado las rutas en un repositorio. Los resultados numéricos de los ejemplos son cálculos/expectativas bajo sus condiciones, no mediciones. No se tuvo acceso al texto íntegro del libro de Freeditorial ni a los contratos internos referidos por la guía. La primera entrega de implementación será el punto 1, previa revisión del alcance.

[M1]: https://developer.mozilla.org/es/docs/Web/CSS
[A2]: https://interfacesweb.github.io/unidades/02-estilos/index.html
[A3]: https://es.learnlayout.com/toc
[A4]: https://web.dev/learn/css/welcome?hl=es
[A5]: https://web.dev/learn/design/welcome?hl=es
[A6]: https://lenguajecss.com/css/
[A7]: https://freeditorial.com/es/books/el-gran-libro-del-diseno-web
[B1]: https://web.dev/baseline
[T1]: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe
[T2]: https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/replaceSync
[T3]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy
[T4]: https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage
[T5]: https://developer.mozilla.org/en-US/docs/Web/API/CSS/supports_static
[T6]: https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle
[T7]: https://github.com/codemirror/lang-css
[T8]: https://github.com/csstree/csstree
