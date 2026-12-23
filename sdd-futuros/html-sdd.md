# AllDoc — SDD de HTML

**Estado:** propuesta para revisión, sin implementación en AllDoc.  
**Fecha de referencia:** 29 de noviembre de 2026.  
**Identidad:** `html` · Lenguajes → HTML · fuente futura `specs/html.md`.

## 1. Punto de partida y alcance

HTML (HyperText Markup Language) es el lenguaje de marcado que describe el contenido, su estructura y su significado. No requiere compilador ni intérprete independiente: el navegador analiza el documento, construye su DOM y lo presenta con su motor de renderizado. CSS define presentación; JavaScript añade comportamiento programable. HTTP transporta recursos y no es HTML. Referencia normativa: [WHATWG HTML Living Standard](https://html.spec.whatwg.org/multipage/) (la edición consultada indica actualización del 27-11-2026); referencia de consulta: [MDN HTML](https://developer.mozilla.org/es/docs/Web/HTML).

**Objetivo:** convertir HTML en un catálogo de consulta por elemento, atributo, regla y tarea, con explicaciones breves en español, ejemplos editables donde sea viable, resultados visuales y diagnósticos diferenciados. No convertir el catálogo en un curso de CSS, JavaScript o frameworks.

**Requisitos del lector:** saber guardar un archivo UTF-8 y abrirlo en un navegador; no se exige programación previa. Para los bloques de integración se introducirán rutas y HTTP básico; CSS y JS serán prerrequisitos únicamente donde se indiquen. Herramientas locales: editor de texto, navegador y, para proyectos HTTP, Python 3 o un servidor estático equivalente.

**Versiones y plataformas:** enseñar `text/html` según el estándar vivo, no congelar el lenguaje en HTML 5.2. HTML5 será término de búsqueda; HTML 4.01, XHTML y sintaxis XML tendrán fichas de comparación, no un catálogo paralelo. El tipo MIME selecciona el modo de análisis; no basta cambiar el doctype para convertir HTML en XHTML. Distinguir conformidad, compatibilidad y política del entorno de práctica. El estándar no garantiza que cada navegador implemente todas las características; registrar versiones reales y soporte por variante en las fichas modernas. Motores objetivo: Chromium/Blink, Firefox/Gecko y Safari/WebKit. No prometer compatibilidad con Internet Explorer ni con versiones no probadas.

### Inventario y transformación de fuentes

La guía SDD adjunta define ocho apartados, navegación, práctica aislada y TDD. El PDF adjunto de Miguel Angel Ortuño Pérez, *Programación Web: HTML, CSS, JavaScript*, URJC, abril de 2026, es la base pedagógica; el capítulo 1 ocupa las páginas físicas 5–35 (el índice impreso difiere en algunos desplazamientos). Se usa para progresión y detección de conceptos, no como autoridad cuando difiere de WHATWG. Ejemplos nuevos, no transcripciones del material CC BY-SA 4.0.

| Material inicial | Decisión y destino |
| --- | --- |
| PDF §1.1–1.3, pp. 5–9: marcado, XML, HTML/HTTP, versiones | Conservar en Fundamentos; reducir cronología a contexto; distinguir estándar vivo y XHTML. |
| PDF §1.4, pp. 10–16: estructura, etiquetas, atributos, validación | Separar Fundamentos, Sintaxis, Documento, Atributos globales y Validación. |
| PDF §1.5, pp. 16–18: cabecera, codificación, CSS/JS | Documento y Recursos; añadir viewport, favicon, política de carga y módulos. |
| PDF §1.6, pp. 19–28: cuerpo, bloque/línea, párrafos, enlaces, tablas, listas e imágenes | Dividir en Semántica, Texto, Enlaces, Listas, Tablas e Imágenes; incorporar modelos de contenido, nombres accesibles, tablas complejas e imágenes adaptables. |
| PDF §1.7, pp. 28–33: formularios, tipos y etiquetas | Tres grupos: Formularios, Tipos de input, Validación y envío; completar asociación, restricciones, serialización y seguridad. |
| PDF §1.8–1.9, pp. 33–34: obsolescencia y referencias de caracteres | Compatibilidad; Sintaxis. Revisar ejemplos de migración y entidades. |
| PDF caps. 2–3: CSS y Bootstrap 5; caps. 4–7: JS, DOM y APIs | Referencias cruzadas a sus áreas; rescatar solamente integración HTML, viewport, elementos y comportamiento nativo. Storage, Workers y geolocalización quedan en Web APIs. |
| MDN HTML y referencia de elementos | Base de consulta de elementos y atributos, inventario de características y enlaces de compatibilidad por ficha. |
| web.dev Learn HTML (portada de 2022) | Completar semántica, foco, navegación, multimedia, detalles, diálogo y componentes. |
| LenguajeHTML.com (índice web sin edición fija) | Contrastar cobertura de cabecera, agrupación, texto, tablas, formularios e interactividad moderna. |
| web.dev Learn Responsive Design | Complementar viewport, imágenes adaptables, internacionalización y accesibilidad; diseño CSS fuera del alcance. |
| Diseño de Interfaces Web, Pedro Prieto | Índice consultado: planificación, estilos, Bootstrap e interacción. Complemento para futuras áreas, no autoridad de sintaxis HTML. |
| El gran libro del diseño web, Freeditorial | Solo se pudo consultar la ficha editorial, no el texto ni su edición original. No se atribuye contenido técnico al libro. |

### Correcciones explícitas del material de partida

| Punto de partida | Criterio para AllDoc y referencia |
| --- | --- |
| PDF §1.3: numeración histórica | Mantener historia como tal; usar el [Living Standard](https://html.spec.whatwg.org/multipage/introduction.html) como norma actual. |
| §1.4: atributos como pares y etiquetas autocerradas | Distinguir booleanos por presencia, restricciones de valores sin comillas, omisión condicionada de etiquetas, elementos vacíos y cierre XML/SVG. Un `div` con `/` no se autocierra en HTML. [Sintaxis](https://html.spec.whatwg.org/multipage/syntax.html), [microsintaxis](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html). |
| §1.4–1.5: metadatos y codificación obligatoria | Usar `lang`, `title` y `meta charset="utf-8"` al inicio como plantilla editorial; distinguir requisitos según contexto y declaración HTTP/BOM. La declaración de codificación en el documento debe quedar dentro de los primeros 1024 bytes. [Metadatos](https://html.spec.whatwg.org/multipage/semantics.html#document-metadata). |
| §1.6: bloque/línea como clasificación del lenguaje | Explicar presentación CSS por separado de categorías HTML y modelos de contenido; no deducir anidamiento válido a partir de `display`. [Modelos de contenido](https://html.spec.whatwg.org/multipage/dom.html#content-models). |
| §1.6: `target`, fragmentos y enlaces `javascript:` | Corregir comillas de los ejemplos; usar fragmentos con `id`; conservar `_self`, `_parent`, `_top`, `_blank` y contexto de navegación; enseñar `rel` y evitar URLs `javascript:`. [Enlaces](https://html.spec.whatwg.org/multipage/links.html). |
| §1.6: `img` y rutas | Enseñar `alt` significativo o vacío según función, `src`/`srcset`, resolución por URL y no por directorio de usuario cuando se sirve por HTTP. [Imágenes](https://html.spec.whatwg.org/multipage/images.html). |
| §1.7: nombres de controles y etiquetas | `name` no tiene una prohibición general de letras españolas; enseñar nombres de campo como cadenas y codificación. Asociar etiquetas también a radio/checkbox; el texto contiguo por sí solo no equivale a `label`. No usar secretos reales. [Formularios](https://html.spec.whatwg.org/multipage/forms.html). |
| §1.7: soporte de tipos de input | No heredar notas de compatibilidad antiguas: consultar [MDN input](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input) y comprobar los controles por navegador; su apariencia puede variar. |
| §1.8: `u` obsoleto | `u` es un elemento vigente con semántica específica, no un sustituto genérico del subrayado CSS. Distinguirlo de `font` y `center` obsoletos. [Semántica textual](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-u-element), [obsolescencia](https://html.spec.whatwg.org/multipage/obsolete.html). |
| §1.9: entidades | Usar el término normativo referencias de caracteres; no todo carácter tiene nombre. `&euro;` representa € y `&iquest;` representa ¿. Enseñar también referencias hexadecimales y ampersand. [Sintaxis](https://html.spec.whatwg.org/multipage/syntax.html#character-references). |
| PDF cap. 3: desactivar zoom con viewport | No enseñar la restricción de zoom como recomendación; conservar accesibilidad y adaptación. [Learn Responsive Design](https://web.dev/learn/design/welcome?hl=es). |

**Bloques propuestos:** A, cimientos y contenido textual; B, enlaces, listas, tablas y medios; C, formularios y accesibilidad; D, recursos, interactividad, integración y legado. La prueba del motor es una entrega técnica separada; el contenido se publica inicialmente con pasos locales si no se acredita la práctica. No se requiere introducir variables, bucles o tipos de programación inexistentes en HTML.

## 2. Temario y dependencias

El orden del árbol es pedagógico; cada ficha también debe servir como referencia independiente. Formato de cada línea: título visible — `clave`; el texto tras el punto y coma describe su alcance, no crea subniveles. Cada grupo empieza con `Definición` (`definicion`). Las claves de ficha son relativas al grupo; la identidad completa es `html/<grupo>/<ficha>`. Búsqueda por nombres exactos de etiquetas y atributos, alias en español e inglés. Los atributos específicos viven con el elemento al que se aplican, salvo que una regla transversal justifique su propia ficha.

### Fundamentos — `fundamentos`

**Bloque:** A. **Prerrequisitos:** ninguno. **Base:** PDF §1.1–1.3; WHATWG introducción; MDN.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- HTML — `html`; marcado, hipertexto y semántica.
- HTML, CSS y JavaScript — `html-css-javascript`; capas de una página y responsabilidades.
- HTML y HTTP — `html-http`; recurso, URL, MIME y respuesta.
- Versiones de HTML — `versiones`; HTML 4.01, HTML5 y estándar vivo.
- HTML y XHTML — `html-xhtml`; text/html frente a application/xhtml+xml.
- Primer documento — `primer-documento`; guardar index.html y abrirlo.

### Sintaxis — `sintaxis`

**Bloque:** A. **Prerrequisitos:** fundamentos. **Base:** PDF §1.4 y §1.9; WHATWG §13.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- Elementos y etiquetas — `elementos-etiquetas`; apertura, contenido y cierre.
- Anidamiento — `anidamiento`; padre, hijo, hermanos y árbol.
- Elementos void — `elementos-void`; img, br, input, meta, otros; sin cierre.
- Etiquetas opcionales — `etiquetas-opcionales`; condiciones de omisión y estilo explícito.
- Atributos — `atributos`; nombre, valor, comillas, duplicados.
- Atributos booleanos — `booleanos`; presencia y ausencia, checked="false" sigue presente.
- Atributos enumerados — `enumerados`; palabras clave y valores por defecto.
- Comentarios — `comentarios`; sintaxis y restricciones.
- Referencias de caracteres — `referencias-caracteres`; &lt;, &amp;, &nbsp;, decimal y hexadecimal.
- Espacios y saltos de línea — `espacios`; colapso habitual y excepciones.
- Mayúsculas y minúsculas — `mayusculas`; nombres HTML frente a valores, XML y SVG.
- Modelos de contenido — `modelos-contenido`; flow, phrasing, metadata, interactive, transparent y restricciones.
- Bloque y línea — `bloque-linea`; presentación predeterminada frente a semántica.
- DOM y recuperación del parser — `dom-parser`; nodos implícitos, errores y diferencia fuente/DOM.

### Documento y metadatos — `documento`

**Bloque:** A. **Prerrequisitos:** sintaxis. **Base:** PDF §1.4–1.5; WHATWG §4.1–4.2; web.dev; LenguajeHTML.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- DOCTYPE — `doctype`; modo estándar y quirks.
- html — `html`; elemento raíz y lang.
- head — `head`; metadatos del documento.
- body — `body`; contenido del documento.
- title — `title`; título de pestaña y de documento.
- meta charset — `meta-charset`; UTF-8, cabecera HTTP y BOM.
- meta viewport — `meta-viewport`; width=device-width, initial-scale y zoom.
- meta description — `meta-description`; descripción, author y robots; sin promesas SEO.
- base — `base`; URL base, destino y efecto sobre fragmentos.
- link — `link`; rel, href, type y media.
- Favicon — `favicon`; rel=icon y archivo local.
- Metadatos sociales — `metadatos-sociales`; Open Graph como convención externa; verificación adicional.

### Atributos globales — `atributos-globales`

**Bloque:** A. **Prerrequisitos:** sintaxis, documento. **Base:** WHATWG §3.2; MDN atributos globales; PDF §1.4 y §2.3.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- id — `id`; identidad única, fragmentos y asociaciones.
- class — `class`; tokens separados por espacios.
- title — `title`; información consultiva; no reemplaza label o alt.
- lang — `lang`; etiqueta de idioma BCP 47.
- dir — `dir`; ltr, rtl, auto; no confundir con CSS.
- data-* — `data`; datos personalizados y enlace a dataset JS.
- hidden — `hidden`; estado oculto, variante until-found condicionada a soporte.
- style — `style`; estilo en línea y enlace a CSS.
- tabindex — `tabindex`; orden natural, 0, -1; evitar positivos.
- contenteditable — `contenteditable`; atributo enumerado y edición nativa.
- spellcheck — `spellcheck`; preferencia de corrección ortográfica.
- translate — `translate`; indicación para traducción.
- inert — `inert`; subárbol no interactivo.
- accesskey — `accesskey`; dependencia de plataforma, evitar conflictos.
- draggable — `draggable`; atributo enumerado; API de arrastre externa.

### Estructura semántica — `semantica`

**Bloque:** A. **Prerrequisitos:** documento, atributos-globales. **Base:** PDF §1.6; WHATWG secciones y agrupación; web.dev.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- h1–h6 — `encabezados`; jerarquía explícita y niveles.
- main — `main`; contenido dominante.
- header — `header`; cabecera de página o sección.
- footer — `footer`; pie de página o sección.
- nav — `nav`; bloques principales de navegación.
- section — `section`; sección temática con encabezado.
- article — `article`; contenido autónomo.
- aside — `aside`; contenido complementario.
- address — `address`; contacto del contexto correspondiente.
- hgroup — `hgroup`; encabezado y texto secundario.
- div — `div`; contenedor genérico cuando no hay mejor semántica.
- search — `search`; región de búsqueda o filtrado; comprobar soporte.
- figure y figcaption — `figure`; contenido autocontenido y leyenda.

### Texto — `texto`

**Bloque:** A. **Prerrequisitos:** sintaxis, semantica. **Base:** PDF §1.6; WHATWG semántica textual; MDN; LenguajeHTML.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- p — `p`; párrafo y phrasing content.
- br y wbr — `saltos`; salto forzado y oportunidad de corte.
- hr — `hr`; separación temática.
- strong — `strong`; importancia, no solo negrita.
- em — `em`; énfasis, no solo cursiva.
- b, i, u y s — `b-i-u-s`; diferentes significados semánticos.
- mark — `mark`; relevancia contextual.
- small — `small`; comentarios secundarios y letra pequeña.
- span — `span`; contenedor textual sin semántica propia.
- blockquote — `blockquote`; cita en bloque y cite URL.
- q y cite — `q-cite`; cita breve y título de obra.
- abbr y dfn — `abbr-dfn`; abreviatura y término definido.
- sub y sup — `sub-sup`; subíndice y superíndice.
- pre — `pre`; texto preformateado.
- code — `code`; fragmentos de código; combinar con pre.
- kbd, samp y var — `kbd-samp-var`; entrada, salida y variable.
- time — `time`; fecha y hora con datetime.
- data — `data`; valor legible por máquina.
- ins y del — `ins-del`; cambios de contenido.
- bdi y bdo — `bdi-bdo`; aislamiento y dirección bidireccional.
- ruby, rt y rp — `ruby`; anotaciones de pronunciación.

### Enlaces y navegación — `enlaces`

**Bloque:** B. **Prerrequisitos:** documento, atributos-globales, texto. **Base:** PDF §1.6; WHATWG links; web.dev.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- a y href — `a`; hipervínculo, propósito y texto significativo.
- URLs relativas y absolutas — `urls`; resolución, /, ./, ../ y URL base.
- Fragmentos — `fragmentos`; id, #seccion y enlace de salto.
- target — `target`; contextos _self, _blank, _parent, _top.
- rel — `rel`; noopener, noreferrer y relaciones.
- download — `download`; descarga y límites por origen.
- mailto y tel — `mailto-tel`; aplicaciones externas y ejemplos ficticios.
- Navegación entre páginas — `navegacion`; menú, enlaces internos y ubicación actual.

### Listas y agrupación — `listas`

**Bloque:** B. **Prerrequisitos:** semantica, texto. **Base:** PDF §1.6; WHATWG agrupación; web.dev.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- ul — `ul`; lista sin orden.
- ol — `ol`; lista ordenada, start, reversed y type.
- li — `li`; elemento de lista y value.
- dl, dt y dd — `dl`; grupos término-descripción.
- Listas anidadas — `anidadas`; lista hija dentro de li.
- menu — `menu`; lista de comandos; distinguir de menuitem obsoleto.

### Tablas — `tablas`

**Bloque:** B. **Prerrequisitos:** semantica, texto. **Base:** PDF §1.6; WHATWG tablas; MDN; web.dev.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- table — `table`; datos tabulares frente a maquetación.
- tr — `tr`; fila de celdas.
- th y td — `celdas`; encabezado y dato.
- caption — `caption`; título de tabla.
- thead, tbody y tfoot — `grupos-filas`; secciones e inserción implícita de tbody.
- colgroup y col — `columnas`; grupos de columnas.
- colspan y rowspan — `celdas-combinadas`; expansión y cuadrícula sin solapamientos.
- scope — `scope`; asociación de encabezados simples.
- headers e id — `headers`; asociaciones complejas y comprobación accesible.

### Imágenes — `imagenes`

**Bloque:** B. **Prerrequisitos:** documento, enlaces, semantica. **Base:** PDF §1.6; WHATWG imágenes; MDN; web.dev HTML y diseño adaptable.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- img — `img`; src y recurso gráfico.
- alt — `alt`; informativa, decorativa, funcional y recurso ausente.
- width y height — `dimensiones`; dimensiones intrínsecas y espacio reservado.
- srcset y sizes — `srcset-sizes`; densidad y ancho; selección no determinista sin fijar entorno.
- picture y source — `picture`; dirección artística y formatos alternativos.
- loading y decoding — `carga`; lazy/eager y preferencias de decodificación.
- fetchpriority — `fetchpriority`; indicación de prioridad, no garantía.
- map y area — `map-area`; mapa de imagen y alternativas accesibles.

### Multimedia y contenido incrustado — `multimedia`

**Bloque:** B. **Prerrequisitos:** imagenes, enlaces. **Base:** WHATWG medios e incrustación; web.dev; LenguajeHTML.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- audio — `audio`; controls, preload y formatos.
- video — `video`; controls, poster, dimensiones y playsinline.
- source — `source`; alternativas multimedia y MIME.
- track — `track`; WebVTT, captions y subtitles.
- Reproducción y autoplay — `reproduccion`; muted, loop, políticas y gesto de usuario.
- iframe — `iframe`; src, srcdoc, title, loading y contexto anidado.
- sandbox y allow — `sandbox-allow`; restricciones, permisos y orígenes.
- object y embed — `object-embed`; recurso y fallback; uso local controlado.
- SVG y MathML — `svg-mathml`; incrustación y namespaces; referencias a lenguajes propios.
- canvas — `canvas`; superficie, fallback y dependencia de JavaScript.

### Formularios — `formularios`

**Bloque:** C. **Prerrequisitos:** atributos-globales, semantica, enlaces. **Base:** PDF §1.7; WHATWG formularios; web.dev.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- form — `form`; asociación de controles y atributos base.
- label — `label`; for/id, asociación implícita y nombre accesible.
- input — `input`; type, name y value; índice de tipos.
- button — `button`; submit, reset, button; tipo por defecto en formulario.
- textarea — `textarea`; multilínea, rows, cols y valor inicial.
- select, option y optgroup — `select`; selección simple, multiple, selected y grupos.
- datalist — `datalist`; sugerencias no restrictivas.
- fieldset y legend — `fieldset`; agrupación y etiqueta común.
- output — `output`; resultado y relaciones; cálculo requiere JS.
- meter — `meter`; medición dentro de un rango.
- progress — `progress`; avance determinado e indeterminado.
- name, value y form — `asociacion`; identidad para envío y propietario del control.
- disabled y readonly — `disabled-readonly`; diferencias de edición, validación y envío.
- autocomplete e inputmode — `autocomplete-inputmode`; autorrelleno y sugerencia de teclado.
- placeholder — `placeholder`; pista, no nombre accesible.

### Tipos de input — `tipos-input`

**Bloque:** C. **Prerrequisitos:** formularios. **Base:** PDF §1.7; WHATWG input; MDN.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- text, search y tel — `texto`; texto, búsqueda y teléfono sin formato impuesto por tel.
- email y url — `email-url`; restricciones de formato nativas.
- password — `password`; enmascaramiento sin cifrado.
- number — `number`; valor numérico, min, max y step.
- range — `range`; intervalo y valor inicial.
- date — `date`; fecha sin zona horaria.
- time — `time`; hora sin fecha ni zona.
- datetime-local — `datetime-local`; fecha-hora local sin zona.
- month y week — `month-week`; formatos y soporte variable.
- color — `color`; selector y diferencias por navegador.
- checkbox — `checkbox`; opción independiente, checked y value.
- radio — `radio`; grupo por nombre y propietario.
- file — `file`; accept, multiple y selección sin lectura automática.
- hidden — `hidden`; campo no visible, nunca secreto.
- submit, reset y button — `botones`; tipos de acción y valor de submitter.
- image — `image`; botón gráfico, alt y coordenadas de envío.

### Validación y envío de formularios — `validacion-formularios`

**Bloque:** C. **Prerrequisitos:** formularios, tipos-input. **Base:** WHATWG input y form-control-infrastructure; MDN; LenguajeHTML.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- required — `required`; campo obligatorio y excepciones.
- minlength y maxlength — `longitud`; restricción textual, edición del usuario.
- min, max y step — `rango`; límites y paso por tipo.
- pattern — `pattern`; expresión de validación; sintaxis vigente y tipos admitidos.
- Validación nativa — `validacion-nativa`; restricciones, :valid/:invalid y mensajes dependientes del navegador.
- novalidate y formnovalidate — `novalidate`; omitir restricciones al enviar.
- action y method — `action-method`; GET, POST y dialog; destino y diferencias HTTP.
- enctype — `enctype`; urlencoded, multipart/form-data y text/plain.
- Controles enviados — `controles-enviados`; name, disabled, checked, múltiples valores y submitter.
- Atributos de envío por botón — `submitter`; formaction, formmethod, formenctype, formtarget y formnovalidate.
- Seguridad y privacidad — `seguridad`; validar en servidor, HTTPS y datos ficticios.
- Constraint Validation API — `constraint-validation-api`; checkValidity, reportValidity y validity; puente a Web APIs.

### Accesibilidad e internacionalización — `accesibilidad`

**Bloque:** C. **Prerrequisitos:** semantica, enlaces, imagenes, tablas, formularios. **Base:** web.dev HTML y diseño adaptable; MDN; WAI (referencia adicional).

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- Semántica nativa — `semantica-nativa`; elementos por función, regiones y encabezados.
- Nombres accesibles — `nombres-accesibles`; texto, label, alt, aria-label y aria-labelledby.
- Descripción accesible — `descripcion`; aria-describedby y ayuda de campo.
- Teclado y foco — `teclado-foco`; Tab, Shift+Tab, Enter, Space; evitar trampas.
- Enlace de salto — `enlace-salto`; saltar a main y orden de navegación.
- role y aria-* — `aria`; preferir HTML nativo y evitar roles contradictorios.
- Estado y errores — `estados-errores`; required, mensajes y relaciones; no solo color.
- Idioma y bidireccionalidad — `idioma-direccion`; lang, dir, bdi y cambio de idioma.
- Auditoría accesible — `auditoria`; inspección de árbol, teclado y lector de pantalla; no certificar WCAG automáticamente.

### Recursos e integración web — `recursos`

**Bloque:** D. **Prerrequisitos:** documento, enlaces, formularios. **Base:** PDF §1.5, caps. 2 y 4; WHATWG scripting; MDN; LenguajeHTML.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- style — `style`; hoja interna, relación con CSS.
- link rel=stylesheet — `stylesheet`; archivo CSS, media y rutas.
- script — `script`; código clásico, externo y bloque de datos.
- async y defer — `async-defer`; orden de carga de scripts clásicos.
- script type=module — `modulos`; módulos, imports y servidor HTTP.
- noscript — `noscript`; alternativa según scripting habilitado.
- preload y modulepreload — `preload`; carga anticipada por tipo de recurso.
- preconnect y dns-prefetch — `conexiones`; sugerencias al navegador; medir en red real.
- integrity y crossorigin — `integrity-crossorigin`; SRI, CORS y recursos externos.
- referrerpolicy — `referrerpolicy`; política de referencia.
- CSP — `csp`; política HTTP y límites de meta; enlace a seguridad web.

### Interactividad nativa y componentes — `interactividad`

**Bloque:** D. **Prerrequisitos:** formularios, accesibilidad, recursos. **Base:** web.dev; LenguajeHTML; WHATWG elementos interactivos y scripting.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- details y summary — `details`; divulgación nativa y open.
- dialog — `dialog`; diálogo modal/no modal; open, cierre y API JS.
- popover — `popover`; auto/manual y controles declarativos.
- command y commandfor — `invocadores`; acciones declarativas; soporte condicionado.
- contenteditable e inert — `edicion`; aplicación de atributos globales; enlaces canónicos, no duplicar definiciones.
- template — `template`; contenido inerte y uso mediante DOM.
- slot — `slot`; distribución de contenido en Shadow DOM.
- Shadow DOM declarativo — `shadow-dom`; template shadowrootmode y soporte.
- Custom elements — `custom-elements`; nombres y registro mediante JavaScript; enlace a Web Components.
- Eventos HTML — `eventos`; eventos nativos, atributos on* y alternativa addEventListener; ejecución local.

### Validación del marcado y compatibilidad — `validacion`

**Bloque:** D. **Prerrequisitos:** sintaxis, documento, semantica, formularios. **Base:** PDF §1.4, §1.8; WHATWG sintaxis y obsolescencia; MDN.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- Conformidad y renderizado — `conformidad`; documento válido frente a recuperación.
- Nu HTML Checker — `nu-checker`; validación local o servicio externo y diagnósticos.
- DevTools y DOM — `devtools`; inspección del resultado y diferencias respecto a la fuente.
- Errores frecuentes — `errores`; id duplicado, anidamiento, atributos y cierres.
- Elementos y atributos obsoletos — `obsoletos`; font, center, frameset, align, bgcolor y sustituciones.
- Modo quirks y estándares — `quirks`; doctype, compatMode y diferencias históricas.
- Compatibilidad de características — `compatibilidad`; MDN, Baseline y pruebas por navegador.
- Migración HTML antiguo — `migracion`; modernizar documento conservando significado.
- Índice de elementos y atributos — `indice`; entradas canónicas, alias y estado de cobertura.

### Práctica integradora — `practica`

**Bloque:** D. **Prerrequisitos:** todos los grupos anteriores. **Base:** propuesta AllDoc; ejemplos originales.

- Definición — `definicion`; propósito, alcance y relación con los demás grupos.
- Página de un taller — `pagina-taller`; documento semántico con agenda, imágenes y formulario.
- Proyecto multipágina — `multipagina`; rutas relativas, recursos y servidor estático.
- Revisión final — `revision`; validación, accesibilidad, compatibilidad y checklist de entrega.

**Inventario propuesto:** 19 grupos y 226 fichas, incluidas las definiciones. El índice general no duplica fichas; enlaza claves canónicas. Los temas avanzados que no tienen soporte interoperable permanecen documentados con requisitos explícitos.

### Ejercicio integrador: página de un taller de lectura

Construir un pequeño sitio de un taller ficticio, sin frameworks, con cabecera, navegación interna, contenido principal, dos actividades, una agenda tabular, imagen con leyenda y formulario de inscripción. Incorporar `details` para preguntas frecuentes y, como ampliación, un `dialog` con comportamiento nativo si el navegador lo admite. Separar presentación CSS opcional de la estructura HTML. El ejercicio completo se realiza localmente sobre HTTP; una versión de un solo archivo, sin envíos, será candidata al panel. No hace falta una base de datos. No enviar datos a terceros.

Criterios: navegación a la sección de agenda; cuatro filas de actividades; encabezados de tabla correctamente asociados; imagen con nombre accesible; elegir una actividad con teclado; formulario que rechace datos vacíos; un GET de prueba que contenga los campos esperados (solo en entorno local); FAQ que pueda expandirse y contraerse; ninguna pérdida de significado sin CSS. Validar el marcado y documentar cualquier diferencia real por navegador. Las etapas del ejercicio se pueden distribuir entre bloques A–D sin depender de la integración del editor.

## 3. Contrato editorial y navegación

### Fuente y estructura

`specs/html.md` será la única fuente versionada de contenido. El generador existente deberá leer `##` como grupo, `###` como ficha y `####` como ejemplo. La forma exacta de declarar claves de grupo y ejemplo se cotejará con el parser real de AllDoc en el punto 1; se propone el campo `**Clave:**` tanto para grupo como para ficha, y para ejemplo si lo admite el contrato. No modificar el parser de otros lenguajes para acomodar HTML sin pruebas de regresión.

Campos de ficha: **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** opcional. Cada ejemplo: clave estable, objetivo, requisitos, modo (documento completo/fragmento/proyecto), código cercado, pasos cuando proceda, resultado esperado observable y referencias. Para ejecución integrada, mantener metadatos de práctica por ejemplo (no por ficha): modo, archivo de entrada, recursos, familia, versión de perfil, capacidades y evidencia que habilita el botón. Estos campos son propuesta lógica; decidir su representación conforme al contrato actual, no un nuevo formato impuesto. El estado inicial de todos los ejemplos es `local` o `candidate`, nunca `verified` por defecto.

Convenciones:

- Títulos técnicos sin numeración. Elementos y atributos se presentan como código en el texto; sus claves no contienen `<`, `>`, `*` ni acentos. Incluir búsquedas literales como `<input type="radio">`, `checkbox`, `ancla`, `anchor`, `etiqueta`, `label` o `required`.
- Escribir documentos con UTF-8, `<!doctype html>`, `lang="es"`, `head`, `title`, `body`, nombres de etiqueta en minúsculas, comillas dobles y cierre explícito cuando exista. Incluir viewport en proyectos de página; no confundir decisiones de estilo con obligaciones normativas.
- Evitar código remoto, analítica, datos personales, fuentes o imágenes de terceros en prácticas reproducibles. Los ejemplos de enlaces externos utilizarán destinos ficticios o documentación, sin abrirlos desde el panel restringido.
- Los fragmentos requieren contexto explícito (por ejemplo `tbody` para una fila); el panel prepara un documento completo reproducible y muestra al usuario la envoltura antes de ejecutar. No evaluar selecciones arbitrarias como si fueran documentos. Los ejemplos multipágina llevan archivos separados y comandos desde la raíz indicada.
- MDX no debe interpretar el HTML de las fichas: almacenar ejemplos en fences `html`, atributos como texto escapado y resultados como texto o componentes de práctica controlados. Nunca ejecutar ejemplos al construir Docusaurus ni al abrir una ficha.
- Un resultado esperado describe contenido, estructura, interacción o propiedad observable, no una captura pixel a pixel. Si un ejemplo ilustra un error, registrar un diagnóstico de referencia con herramienta/versionado, código de regla si existe y corrección; separar texto de diagnóstico variable, error de conformidad y restricción de AllDoc.
- Cada característica experimental o de soporte desigual indica el navegador y la versión observados, alternativa compatible y estado de cobertura. Una ficha nunca declara que todos los navegadores se comportan igual por el mero hecho de estar en WHATWG.

### Ficha de muestra para `specs/html.md`

El siguiente extracto es una propuesta editorial válida para discutir el punto 1. Los cuatro acentos graves externos preservan los fences de los ejemplos.

````markdown
## Formularios

**Clave:** formularios

### Definición

**Clave:** definicion

**Definición:** Los formularios HTML reúnen controles que permiten introducir, seleccionar y, cuando corresponde, enviar información.

**Búsqueda:** form, formulario, controles, form controls

**Para recordar:** Una página puede contener varios formularios; cada control tiene reglas de asociación con un formulario.

### label

**Clave:** label

**Definición:** El elemento `label` identifica un control etiquetable. `for` se asocia con el `id` del control; también es posible contener el control dentro de `label`.

**Búsqueda:** label, for, id, etiqueta de formulario, accessible name, checkbox

**Para recordar:** Usa una etiqueta asociada para cada control que la necesite. `placeholder` no la sustituye.

**Nota:** `name` identifica el dato al enviarlo; `id` identifica el elemento en el documento. No necesitan ser iguales.

#### Asociar una etiqueta a una casilla

**Clave:** asociar-casilla

**Objetivo:** Comprobar que pulsar sobre la etiqueta modifica el estado de la casilla.

**Requisitos:** navegador con HTML; documento completo `index.html`; sin CSS, JavaScript ni red. Práctica integrada candidata, todavía no acreditada.

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Inscripción</title>
</head>
<body>
  <form>
    <input type="checkbox" id="recordatorio" name="avisos" value="si">
    <label for="recordatorio">Recibir un recordatorio</label>
  </form>
</body>
</html>
```

**Pasos:** Guarda el archivo y ábrelo. Pulsa el texto de la etiqueta; vuelve a pulsarlo. Cambia `for="recordatorio"` por `for="otro"` y repite.

**Resultado esperado:** Inicialmente la casilla está desmarcada. El primer clic sobre la etiqueta la marca y el segundo la desmarca. Al romper la asociación, pulsar el texto ya no alterna la casilla. El nombre accesible original es «Recibir un recordatorio». Resultado de referencia, no ejecución observada en AllDoc.

**Referencia:** [WHATWG: label](https://html.spec.whatwg.org/multipage/forms.html#the-label-element).
````

### Rutas y comportamiento del catálogo

| Concepto | Ruta propuesta |
| --- | --- |
| HTML | `/apuntes/lenguajes/html/` |
| Grupo Formularios | `/apuntes/lenguajes/html/formularios/` |
| Definición | `/apuntes/lenguajes/html/formularios/definicion/` |
| label | `/apuntes/lenguajes/html/formularios/label/` |
| Referencias de caracteres | `/apuntes/lenguajes/html/sintaxis/referencias-caracteres/` |
| Ejemplo | `/apuntes/lenguajes/html/formularios/label/#asociar-casilla` |

La URL de grupo puede redirigir a su definición conforme a la convención existente. Las rutas anteriores son propuestas y deberán ajustarse en el punto 1 si el generador actual usa otra estructura. Al entrar en Lenguajes, HTML y sus grupos comienzan contraídos; al abrir una ruta directa se expanden exclusivamente los ancestros necesarios y se marca la ficha. Las demás ramas conservan el comportamiento del menú actual. Atrás/adelante, recarga, búsqueda, favoritos y recientes resolverán una única identidad para la ficha, incluso si existe un acceso a HTML desde Desarrollo web. No replicar `specs/html.md` ni crear otro perfil de práctica para el mismo concepto.

Pruebas de contrato: inventario frente a árbol generado; claves válidas y únicas por ámbito; Definición primera; secciones requeridas; renderizado de fences, entidades y `<input>` como texto; enlaces internos sin roturas; búsqueda por `&lt;`, `srcset`, `label`, `radio button`, `etiqueta de formulario` y códigos de validación acreditados. Probar ruta directa, navegación de vuelta, apertura desde resultado de búsqueda, favorito y reciente. Verificar que todos resuelven la misma clave y que ningún fragmento Markdown ejecuta código.

## 4. Datos, archivos y proyectos

### Datos de ejemplo

No hay dataset global como en SQL: HTML trabaja con documentos y controles. Cada ejemplo contiene sus propios textos y valores iniciales. Por tanto no se muestra la sección **Datos** sobre el editor. En proyectos se proporcionan archivos y recursos, no una base de datos. Para practicar tablas, listas, imágenes y formularios reutilizar una semilla editorial pequeña, ficticia y determinista; no se impone un estado compartido entre fichas.

| ID de actividad | Nombre | Día | Duración (min) | Cupo | Disponible |
| --- | --- | --- | ---: | ---: | --- |
| lectura | Lectura inicial | sábado | 30 | 12 | sí |
| escritura | Escritura creativa | sábado | 45 | 0 | no |
| poesia | Poesía y café | domingo | 60 | 8 | sí |
| cierre | Cierre & preguntas | domingo | 15 | 4 | sí |

Casos de borde: texto con acentos y ampersand, cupo cero, etiqueta larga, control sin selección, selección múltiple, campo deshabilitado, imagen decorativa e imagen ausente. Los identificadores son cadenas; duración y cupo son cantidades representadas como texto HTML; no hay cálculo automático. Relación: cada actividad se referencia desde agenda y opción de formulario por su ID, y cada etiqueta se asocia a un control por `id`. Las fichas de formularios usan valores ficticios (`ana@example.test`, `lectura`, `avisos=si`), nunca contraseñas, archivos o información real. Fijar fecha ISO (`2026-04-18`) cuando se enseñen formatos de fecha; no confundirla con la fecha de ejecución.

### Proyecto propuesto y recursos

```
taller-html/
  index.html
  agenda.html
  confirmacion.html
  assets/
    portada-320.png
    portada-640.png
    portada-decorativa.png
    icono.png
    bienvenida.mp4
    bienvenida.webm
    bienvenida-es.vtt
    audio.ogg
    audio.mp3
  css/
    estilos.css
  js/
    interaccion.js
```

| Archivo | Contenido o finalidad |
| --- | --- |
| `index.html` | Documento completo: encabezado, nav, main, figure, actividades, FAQ y formulario con `action="confirmacion.html" method="get"`. |
| `agenda.html` | Tabla de cuatro actividades, caption, scope y enlace de regreso. |
| `confirmacion.html` | Página estática que indica que el GET es de prueba; no simula almacenamiento ni procesamiento de servidor. La URL es el resultado observable. |
| `assets/portada-320.png`, `portada-640.png` | Dos variantes originales de una misma ilustración de 320 y 640 px de ancho, relación de aspecto idéntica, para `srcset`. La variante decorativa sirve para `alt=""`; `icono.png` para favicon. |
| `assets/bienvenida.mp4`, `.webm`, `bienvenida-es.vtt` | Clip breve original de 3 s, MP4 H.264/AAC y WebM VP9/Opus como candidatos; VTT UTF-8 con `WEBVTT`, línea vacía y un cue `00:00:00.000 --> 00:00:03.000` con texto «Bienvenida al taller». Registrar codecs reales al producir los medios. |
| `assets/audio.ogg`, `audio.mp3` | Audio original breve con alternativas Opus/Vorbis (fijar codec al generar) y MP3. Comprobar reproducción por navegador; incluir transcripción textual. |
| `css/estilos.css` | Opcional; reglas simples de presentación que no cambian la estructura ni el nombre accesible. |
| `js/interaccion.js` | Opcional, únicamente para ejemplos de carga y comportamiento DOM: abrir/cerrar diálogo o actualizar `output`; sin red, storage ni módulos remotos. |

Los recursos anteriores son entregables futuros, no archivos adjuntos a este SDD. Mantener un manifiesto por ejemplo con ruta, MIME, bytes, SHA-256, licencia/procedencia y, cuando aplique, dimensiones/duración/codec. Publicar solo recursos propios o con licencia compatible y atribución. No extraer imágenes de los apuntes para los ejemplos. Las variantes multimedia solo se habilitarán si los archivos existen y se prueban. Los ejemplos de `srcset`, `picture` y `base` requieren un proyecto o un mapeo de recursos explícito; no sustituir rutas por URLs externas sin indicarlo.

### Ejecución local reproducible

Para un documento autocontenido: guardar como `index.html` y abrirlo directamente en navegador. Para los proyectos, una vez generados los archivos, desde la raíz del proyecto:

```sh
cd taller-html
python3 -m http.server 8000 --bind 127.0.0.1
```

En Windows, si se dispone del lanzador de Python: `py -3 -m http.server 8000 --bind 127.0.0.1`. Abrir `http://127.0.0.1:8000/index.html`; ir a la agenda, regresar y enviar el formulario con `actividad=lectura` y `avisos=si`. La URL de confirmación debe contener los pares correspondientes, independientemente del orden que el ejemplo declare o verifique. Terminar el servidor con Ctrl+C. `http.server` sirve archivos; no implementa recepción POST ni persistencia. Para los ejemplos POST/multipart, entregar un servidor local de eco específico del ejercicio que acepte únicamente datos ficticios y devuelva método, Content-Type y campos; no prometer que el servidor estático los procesa. Fijar dependencias, versión, comandos y prueba antes de publicar esa familia.

Para Nu HTML Checker, descargar una release del [repositorio oficial](https://github.com/validator/validator/releases), registrar versión y Java requerido y ejecutar desde la misma raíz, con la ruta real al JAR instalado:

```sh
java -jar /ruta/a/vnu.jar --version
java -jar /ruta/a/vnu.jar --errors-only index.html agenda.html confirmacion.html
```

En CI, sustituir la ruta por un artefacto fijado con hash. Esperar ausencia de errores para documentos de referencia; comprobar código de salida y conservar diagnósticos. Comando documentado por [vnu](https://validator.github.io/validator/docs/vnu.1.html), todavía no ejecutado sobre estos archivos futuros. Para errores intencionales conservar archivos aparte y verificar que el comprobador detecta el fallo. La versión en línea `https://validator.w3.org/nu/` es opción externa y no se envía código automáticamente.

### Estado y reinicio

El panel mantiene borradores por `html/grupo/ficha/ejemplo` y modo de práctica libre con identidad separada. Al volver a una ficha se recupera el último borrador; al cambiar de herramienta se preserva según el contrato de práctica de AllDoc. El resultado pertenece a una revisión concreta del texto; cambiar código no lo vuelve a ejecutar. La interacción con un formulario, scroll, foco, `details.open` y DOM generado son efímeros y vuelven al estado inicial en cada ejecución. No persistir campos introducidos en la vista previa ni archivos escogidos. **Reiniciar entorno** elimina resultado/estado del iframe y Worker y vuelve a preparar recursos sin borrar el código. **Restaurar ejemplo** recupera el código y archivos versionados, con confirmación o copia recuperable si hay cambios. El borrador persistente se limita al texto y archivos textuales autorizados; nunca almacenamiento del iframe de usuario.

## 5. Ejecución y alternativas de navegador

### Decisión técnica propuesta

HTML no necesita WASM ni un compilador de servidor. El motor real para renderizar será el navegador del lector, en un documento separado. CodeMirror es editor, no motor de ejecución. Un navegador puede recuperar errores de marcado: por ello renderizar no equivale a validar. Se propone una combinación de vista previa nativa aislada, análisis/lint en Worker y validación de conformidad en CI/local. La renderización integrada no enviará el documento editado a un servidor. Todo es candidato hasta pasar el punto 6.

| Alternativa | Capacidades y límites | Decisión |
| --- | --- | --- |
| Iframe `srcdoc` con `sandbox` sin permisos de script ni origen, dentro de runner estático separado | Parser HTML y renderizador del navegador; semántica, formularios sin envío, controles nativos, documentos autocontenidos. No ejecución JS en la fase inicial. No acceso al DOM del padre desde el marco. [WHATWG iframe](https://html.spec.whatwg.org/multipage/iframe-embed-object.html#the-iframe-element), [MDN srcdoc](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/srcdoc). | Preferida para el subconjunto estático acreditado; no insertar HTML sin revisar en el DOM de AllDoc. |
| URL `blob:` en iframe aislado | Documento generado a partir del texto; puede facilitar determinados proyectos, pero tiene reglas de origen, resolución de rutas y revocación que deben comprobarse. | Alternativa para recursos/documentos; no necesaria para primera entrega. |
| `DOMParser` / parse5 | Análisis del árbol, no motor visual. `DOMParser` no es un sanitizador; no analizar HTML no confiable en el documento principal. parse5 ofrece errores de parser y ubicaciones; candidato a Worker JS. [API parse5](https://parse5.js.org/interfaces/parse5.ParserOptions.html). | Candidato para diagnóstico de sintaxis, inspección de árbol y preanálisis, sin afirmar equivalencia total con un navegador concreto. |
| `html-validate/browser` | Validador JS con bundle para navegador y reglas configurables; no cubre automáticamente toda la conformidad WHATWG. [Documentación del proveedor](https://html-validate.org/dev/running-in-browser.html). | Candidato para lint local en Worker. Comparar contra Nu y no presentar sus diagnósticos como errores del navegador. |
| Nu HTML Checker | Comprobador de conformidad que se puede ejecutar localmente o como servicio. No es motor gráfico ni requiere integrarlo en el navegador. [Documentación](https://validator.github.io/validator/). | Referencia de CI/local; servicio público opcional fuera de AllDoc. |
| Iframe con scripts de usuario | HTML + JS real y DOM; el Worker no dispone de DOM, y el sandbox no asegura la terminación de un bucle ni impide por sí solo toda navegación. | Fuera de la primera integración; requiere diseño de perfil web compartido, aislamiento y pruebas adicionales. |

Versiones y licencias: HTML estándar vivo, navegador instalado (sin redistribuir motores); registrar su nombre, versión y sistema. Candidatos `@codemirror/lang-html` (MIT), parse5 serie 8 (MIT), `html-validate` bundle browser (MIT; confirmar versión y dependencias en release fijada), Nu Checker (proyecto bajo MIT; conservar avisos de componentes incorporados). No se ha instalado ni fijado un lockfile; seleccionar versiones exactas compatibles con AllDoc en el punto 6 y conservar hashes, SBOM/avisos y configuración de reglas. No se necesita biblioteca estándar de lenguaje, gestor de paquetes del lector ni WASM para HTML nativo. El linter y parser JS se cargan diferidos y no tienen acceso al sistema de archivos o CLI de Node dentro del navegador; probar su bundle sin polyfills innecesarios.

Costo: cero descarga adicional de compilador de HTML; sí hay costo de editor, runner, Worker y posibles parsers, lint y medios. No se conocen aún bytes ni memoria reales. Presupuestos iniciales propuestos: código de entrada 128 KiB UTF-8, máximo 5 000 nodos y profundidad 80 para el subconjunto estático; 100 diagnósticos visibles; 2 s de análisis por corrida, 5 s para preparación/render simple y 10 s para primera carga bajo red de prueba definida. Estos límites son política de AllDoc, no límites de HTML; ajustar con medición y explicar rechazos. Medir JS bruto/comprimido, bytes de fixtures, solicitudes, p50/p95 de preparación y ejecución y memoria cuando sea medible. No se promete capacidad de abortar síncronamente un render nativo colgado.

### Matriz por familia y entorno

En todas las filas la evidencia AllDoc es pendiente. La acción disponible hasta acreditarla es **Ejecutar en tu entorno**; el destino del candidato es **Probar este ejemplo** solo tras pasar pruebas de cobertura y seguridad de esa familia.

| Familia | Requisitos | Evidencia / resultado de referencia | Acción futura y comprobación pendiente |
| --- | --- | --- | --- |
| Documento, texto, semántica, listas, tablas | HTML autocontenido sin recursos | Navegador nativo; edición cambia estructura/texto; tabla conserva celdas | Integrada tras prueba de documento completo, DOCTYPE, entidades, listas y tablas. |
| Errores, etiquetas omitidas y obsoletas | Parser, validador y documento | Diagnósticos reales de herramienta; recuperación visible si es seguro | Lint integrado candidato; render original de casos de recuperación solo si se admite sin alterar el marcado. Comparar con Nu. |
| `title`, `lang`, `dir`, `head`, viewport | Documento, inspección y tamaños | Título/metadato del marco, dirección y comportamiento de viewport; no pestaña de AllDoc | Integrada únicamente para observables en marco; viewport de dispositivo real, favicon y SEO quedan locales. |
| Atributos y contenido interactivo nativo | Controles, `details`, `contenteditable`, `hidden`, `inert` | Cambios mediante clic y teclado; reset determinista | Integrada por elemento tras probar foco y soporte. |
| Formularios sin envío | label, checkbox, radio, select, textarea, controles numéricos, etc. | Estado y asociación nativos; diferencias de widgets | Integrada tras prueba por tipo; sin permisos de envío. `file` y datos reales excluidos. |
| Restricciones de formulario | Navegador, control y evento de submit | Estado válido/inválido y bloqueo nativo | Local hasta comprobar validación bajo sandbox sin envíos; no confundir bloqueo del sandbox con error de formulario. |
| GET/POST, `enctype`, `formaction`, file | Proyecto HTTP y receptor según caso | GET en URL, POST en receptor controlado y encoding verificable | Local. `method=dialog` puede acreditarse por separado; no habilitar POST/red en runner. |
| Fragmentos y navegación | URL base y destinos | Salto a ID; cambio de documento | Fragmento integrado solo tras acreditar `about:srcdoc#id` o mapeo declarado; navegación multipágina, descargas, `mailto`/`tel` y targets externos locales. |
| Imágenes simples | Recurso propio fijado | Imagen visible, caso alternativo sin imagen | Integrada tras probar assets precargados y CSP; transformación de ruta explícita. |
| `picture`, `srcset`, `sizes`, `loading` | Archivos, viewport, DPR y condiciones de caché | Candidato elegido válido para condiciones, no identidad única universal | Local inicialmente; prueba específica de recursos y resolución de URLs. |
| Audio, video, track | Medios originales y codecs | Reproducción por gesto, texto de subtítulos; sin autoplay obligatorio | Local inicialmente; candidata tras verificar bytes, soporte, CSP y pausa/reset. |
| CSS integrado y externo | Hoja propia, sin red | Cambia presentación conservando estructura | Local primero; inline candidato bajo política específica de CSS; archivos externos requieren resolver recursos. |
| iframe, object, embed, sandbox, SRI, CSP, CORS, base | Documentos y cabeceras HTTP, dos orígenes según caso | Resultado real de política, red o navegación | Local con pasos y pruebas; no debilitar el sandbox del panel para enseñar sus restricciones. |
| `dialog`, popover, command/commandfor | Soporte nativo, atributos o JS según ejemplo | Apertura/cierre, foco, Esc cuando aplique | Declarativo candidato si se acredita; variantes JS y soporte no confirmado locales. |
| `template`, `slot`, Shadow DOM declarativo | Navegador con soporte específico | Render/inercia y distribución de contenido | Declarativos candidatos por separado; registro de custom elements y variantes JS locales. |
| Scripts, eventos, canvas, APIs, módulos | JS, DOM y HTTP para imports | Comportamiento ejecutado y diagnóstico JS real | Local y referencia a JS/Web APIs; futura integración web requiere otro SDD o ampliación aprobada. |
| XHTML, HTML histórico y quirks | MIME y navegador adecuados | Comparación controlada del análisis | Local al inicio; nunca usar `text/html` para afirmar que se probó XML. |
| Proyecto integrador | Archivos de §4 y servidor estático | Navegación, tabla, formulario GET y validación | Local completo; versión autocontenida sin envío candidata por etapas. |

### Prueba técnica acotada (punto 6)

1. Preparar runner aislado, Worker y dependencias estáticas con versiones fijadas. Guardar el texto de entrada como revisión `r1`: documento HTML explícito con `h1` «Hola, HTML» y casilla etiquetada. Ejecutarlo manualmente; comprobar el texto y el estado inicial del control en el marco. Cambiar a `r2` con título visible «Hola, AllDoc» y otro `checked`; antes de ejecutar el resultado sigue en `r1`, después cambia a `r2` y el estado se marca. Probar clic en label y teclado.
2. Introducir error intencional: `id` duplicado en dos elementos y, en otro fixture, etiqueta de cierre `</div>` ausente. Obtener diagnósticos reales de lint y/o parser con código de regla, línea, columna y origen de herramienta; comparar con Nu local. Para un parse error inequívoco usar atributo duplicado (`<p id="a" id="b">Texto</p>`), registrar código real (p. ej. `duplicate-attribute` en parse5 si la versión lo emite). No inventar mensajes en pantalla. Si no hay diagnóstico de una familia, documentar límite y mantenerla local si exige ese diagnóstico.
3. Preparar todos los recursos estáticos necesarios; bloquear red con el runner ya cargado, ejecutar otra edición, verificar resultado y diagnóstico reales. Confirmar cero solicitudes salientes y repetir con datos precargados. Carga inicial offline sin caché no es parte de esta garantía. No sustituir por una salida precalculada.
4. Probar adversarialmente el aislamiento (véase §6): scripts, navegación, URLs remotas, CSS, mensajes falsos, documentos demasiado grandes, parser diferencial y borrador intacto. No habilitar la práctica si la política de red o límites no se verifican. Registrar fallo funcional rojo antes de construir, y evidencia verde solo en motores probados.
5. Ejecutar en Chromium, Firefox y WebKit, más Safari real/iOS y Chrome Android según disponibilidad; Playwright WebKit no equivale a Safari real. Registrar navegador exacto, SO, dispositivos/tamaños, commit, lockfile, tamaño de artefactos, tiempo de carga y ejecución, diagnósticos, solicitudes y limitaciones. El soporte de un solo navegador no autoriza habilitar todos sin detección o comunicación de alcance.

## 6. Integración con el editor de AllDoc

### Experiencia y contrato lógico

Reutilizar el panel contextual Docusaurus/React/TypeScript/CodeMirror. No cargar editor, runner ni linter al navegar fichas de lectura. Al pulsar **Probar este ejemplo** (solo ejemplo acreditado), abrir el panel con contexto HTML y plantilla editable; recuperar borrador si existe sin sobrescribirlo. La ejecución es explícita mediante el botón y el atajo ya usado por AllDoc (si no existe uno, propuesta Ctrl/⌘+Enter). Ambos ejecutan el documento completo activo y la misma revisión; no ejecutar selección parcial. Mostrar **Editor → Resultado**, con pestañas de archivos solamente para proyectos que hayan acreditado soporte. El nombre de archivo predeterminado es `index.html`.

Resultado:

- Vista previa real con scroll propio, tamaño del viewport del panel, título accesible del iframe y controles nativos. Identificar «HTML · navegador del lector» y versión cuando pueda determinarse sin fingir precisión; mostrar versión exacta en evidencias de test. Resultado vacío puede ser correcto (p. ej. metadatos). No inyectar estilos globales de AllDoc.
- Sección Diagnósticos separada: severidad, regla/código, herramienta, ubicación, archivo y revisión. Diferenciar `parser`, `lint`, `policy`, `resource`, `runtime` y `infrastructure`. Si no hay diagnósticos de lint decir «Sin incidencias de las reglas ejecutadas», no «HTML válido» sin comprobación normativa. Pulsar ubicación lleva al editor y selecciona rango original; preservar offsets UTF-16/Unicode y saltos CRLF, verificar caracteres acentuados y emoji. No confundir fallo de CSP del panel con defecto de HTML.
- Estado de preparación/carga, listo, ejecutando, resultado, error, cancelado y desactualizado. Mostrar revisión (`runId`, hash o contador monotónico) de resultado y diagnóstico. Ignorar respuestas anteriores al último run o del perfil anterior. Si linter falla, reportar fallo de infraestructura y no falsear el estado; si se necesita para la política de seguridad, no renderizar.
- Acción **Detener** termina Worker y elimina la vista previa; si el navegador no responde, no garantizar terminación inmediata de renderer. Nuevo run recrea marco y estado. Mantener borrador y permitir restaurar sin perder trabajo.

CodeMirror: cargar `@codemirror/lang-html` al activar perfil; sintaxis, indentación, cierre automático y autocompletado según la API instalada. Sugerir etiquetas y atributos conocidos, valores enumerados si existe catálogo acreditado, cierres coherentes con elementos void, IDs del documento para `for` y fragmentos, y rutas de recursos del manifiesto si corresponde. Separar catálogo estático de símbolos detectados en revisión vigente; no presentar sugerencia como prueba de conformidad o soporte. Probar inserción en `<inp`, `type="ra`, `</`, `for="rec`, `src="assets/` y documento con comillas/acentos; reemplazar el rango correcto sin duplicar delimitadores. No habilitar sugerencias de JS/CSS como si fueran parte del motor HTML; perfiles futuros las comparten con sus áreas. [CodeMirror HTML](https://github.com/codemirror/lang-html).

### Aislamiento y arquitectura propuesta

Docusaurus en Cloudflare Pages; runner, Worker, bundles y fixtures versionados en Cloudflare Workers Static Assets, en origen distinto y sin cookies ni credenciales de la aplicación. El nombre de dominio real, rutas y cabeceras son decisiones de implementación del punto 6. No se ha consultado `practice-sdd.md` ni `practice-runtime-deployment.md`, por lo que el diseño debe cotejarse antes de modificar la infraestructura.

```text
AllDoc (React + CodeMirror, origen A)
  │ mensaje con runId, revisión, texto y capacidades
  ▼
Runner de confianza (iframe de origen B, assets estáticos)
  ├─ Worker de análisis/lint/política (sin DOM, red denegada)
  └─ iframe de vista previa sandbox="" (origen opaco)
       └─ parser/renderizador HTML real del navegador
```

El runner de confianza no ejecuta scripts de usuario, no incorpora HTML editado con `innerHTML` en su DOM y no expone datos sensibles. El Worker analiza texto y devuelve resultados estructurados, no código ejecutable. El marco interior no tiene `allow-scripts`, `allow-same-origin`, `allow-forms`, `allow-popups`, permisos de navegación superior o descargas. No conceder permisos de cámara, micrófono, geolocalización, portapapeles ni otros servicios. Verificar la herencia de CSP para `srcdoc`; no confiar en soporte universal del atributo experimental `iframe.csp` ni en `navigate-to`. El sandbox por sí solo no evita toda petición de red o navegación del propio iframe.

**Política de marcado de primera entrega:** subconjunto estático por lista de elementos y atributos admitidos. Rechazar antes de renderizar markup fuera de perfil, URLs de red, `javascript:`, `data:` arbitrarios, `ping`, `srcset` sin resolver, `action`, `formaction`, `target` externos, `meta http-equiv`, `base`, `script`, handlers `on*`, `iframe`, `object`, `embed`, SVG/MathML y estilos de usuario hasta pruebas específicas. Validar valores después de decodificar referencias, con reglas positivas de URI y controles de Unicode. Las imágenes permitidas solo proceden de fixtures locales con MIME y hash verificados; si se transforma una ruta, indicar mapeo y mantener texto original. No permitir enlaces clicables de navegación arbitraria ni subidas de archivos. Las referencias de fragmento requieren prueba específica porque `srcdoc` hereda una URL base del documento que lo contiene.

Para la prueba técnica, evaluar dos formas de preparar el documento: (a) enviar fuente original solo si un análisis léxico/estructural estricto acredita que el subconjunto no presenta diferencias peligrosas entre parsers; (b) reconstruir a partir de árbol permitido mediante serialización segura y explícita. (b) conserva significado para ejemplos estáticos simples, pero puede normalizar errores y modificar el comportamiento de análisis: mostrar aviso de representación transformada, no usarla como evidencia de recuperación del parser original. Si no se puede demostrar seguridad de fuente original, usar (b) para el subconjunto simple y reservar análisis exacto de marcado malformado, DOCTYPE históricos, scripts y recursos arbitrarios al entorno local. No implementar una falsa sanitización por expresiones regulares; la política es independiente del linter. Un ejemplo bloqueado sigue disponible en su ficha con pasos locales. La lista permitida y los recursos son versionados y probados.

**CSP y hosting:** en el runner, ensayar `default-src 'none'`, `script-src 'self'` para código estático de confianza, `worker-src 'self'`, `connect-src 'none'` en la fase sin recursos remotos, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `img-src data:` únicamente si el pipeline necesita imágenes aprobadas, y `style-src` limitado a estilos del runner. Cualquier permiso adicional (p. ej. medios o CSS) exige variante revisada. Worker con su propia CSP restrictiva. AllDoc permite `frame-src` solo para origen B y el runner limita `frame-ancestors` al origen A (aplicar mediante cabecera HTTP); ajustar `frame-src` del runner para `srcdoc` según pruebas. El permiso de cargar datos no autoriza datos de usuario: validar fixtures y URLs por separado. No usar `unsafe-eval` ni CDN en runtime. CORS solo donde sea indispensable para recursos de confianza, MIME correctos, `nosniff`, `Referrer-Policy: no-referrer`, caché inmutable para assets con hash. Si la arquitectura vigente exige otro flujo de precarga, documentar la excepción y verificar que no permite red del código editado. [MDN CSP sandbox](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/sandbox), [WHATWG iframe](https://html.spec.whatwg.org/multipage/iframe-embed-object.html).

**Mensajes:** A y B intercambian por `postMessage` con `targetOrigin` exacto, validación de `event.origin`, `event.source`, esquema estricto, versión de protocolo, nonce de sesión, `runId`, tamaño y tipo. La vista previa opaca no debe comunicar con la aplicación en el alcance inicial; no confiar en `origin === "null"`. El runner informa de la preparación/carga, no de valores DOM que no puede leer por aislamiento. Si en el futuro se necesita inspección en tiempo real, diseñar un canal de confianza separado y autenticar fuente/sesión; no conceder scripts/origen a HTML del usuario para facilitar mediciones. No interpretar `iframe.onload` como éxito semántico. La evidencia de DOM del marco se obtiene desde el harness de pruebas de navegador, no simulando mensajes de ejecución. [MDN postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage).

Contrato lógico (nombres propuestos; adaptar al contrato existente): `prepare(profile, example, assets)`, `run({runId, revision, entry, files})`, `cancel(runId)`, `reset()`, `dispose()`. Respuestas `ready`, `diagnostics`, `previewLoaded`, `blocked`, `error`, `cancelled`, con revisión. No usar datos del iframe de usuario como HTML del padre. El mecanismo real de persistencia del borrador se mantiene en el host AllDoc, no en el runner. Separar reinicio de borrado explícito.

**Límites y recuperación:** medir tiempos por fase; cancelar Worker con `terminate()` y recrearlo ante timeout; retirar marco antiguo y revocar blob URLs si existieran; limitar tamaño UTF-8, nodos, profundidad, mensajes, recursos, diagnósticos y runs simultáneos. Evitar scripts y CSS complejos en primera versión para reducir bloqueo. Limitar cantidad de medios precargados y verificar que audio/video se detienen al cerrar vista. Si excede presupuesto se bloquea antes de renderizar y se ofrece entorno local. Ningún diagnóstico puede perder el borrador o reabrir un marco obsoleto.

### Matriz de verificación UI y seguridad

| Caso | Resultado exigido |
| --- | --- |
| Lectura sin abrir editor | No descargar dependencias de práctica ni ejecutar código; navegación y búsqueda funcionan. |
| Ejemplo acreditado y ejecución manual | Borrador preparado; cambios visibles solo al ejecutar; botón y atajo equivalentes. |
| Cambio de ficha/perfil y recarga | Recupera borrador correcto, descarta mensajes de revisión previa, no altera SQL/Rust. |
| Foco, teclado, pantallas estrechas y rotación | Tab/Shift+Tab sin trampas; Ctrl/⌘+Enter funciona en editor; volver desde resultado; probar 360×800, 768×1024, escritorio, zoom 200% y rotación. Si tabla requiere scroll, es del panel y no de todo AllDoc. |
| Errores y ubicaciones | Diagnóstico auténtico, revisión y fuente; saltar a rango; Unicode y CRLF correctos. |
| Contenido hostil | Probar scripts, onerror, URLs codificadas, `meta refresh`, `base`, enlace externo, `target=_top`, `ping`, formulario GET/POST, SVG, CSS `url()`/`@import`, `srcset`, anidamiento anómalo, marcos; bloqueo o rechazo sin petición saliente, cambio del padre, descarga ni acceso a cookies. |
| Mensajes falsos y ejecuciones concurrentes | Rechazar origen/fuente/nonce/tamaño inválidos y `runId` obsoleto; un solo run activo. |
| Red bloqueada después de preparar | Nueva edición estática, linter y recursos autorizados siguen funcionando; cero salida de red en traza. |
| Timeout, fallo de carga y reset | Estado comprensible, Worker terminado si corresponde, iframe retirado, texto recuperable y nueva ejecución posible. |

## 7. Secuencia de entregas y TDD

Cada punto se implementa únicamente cuando el usuario lo solicite. El contenido no depende de que la prueba técnica del motor sea verde: puntos 2–5 publican ejemplos locales y datos autocontenidos. El punto 6 valida candidatos; el 7 integra únicamente lo aprobado. Los puntos posteriores habilitan familias por ejemplo. No asumir que los comandos de test actuales son los de una plantilla de proyecto; inspeccionar `package.json`, generador, contratos y CI antes de fijarlos.

| Punto | Entregable y alcance | Dependencias | Prueba roja | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Fijar inventario, árbol de §2, claves, rutas, contrato y ficha `label` mínima | Fuentes y revisión de alcance; acceso al repo | Fixture exige `html/formularios/label` y que el código `<input>` aparezca literalmente; hoy falta la representación nueva | Generador crea ficha y ancestros; primera Definición, búsqueda `label`/`for`, rutas sin colisión; registrar comando y salida. Validar contrato de grupo/ejemplo antes de congelarlo. |
| 2 | Bloque A: fundamentos, sintaxis, documento, atributos, semántica y texto | 1 | Caso de documento mínimo, referencias de caracteres y fichas ausentes; prueba de texto escapado | Todas las fichas de A, ejemplos propios y local verificable; Nu sin errores en casos válidos, caso inválido detectado, snapshots/AST del catálogo. |
| 3 | Bloque B: enlaces, listas, tablas, imágenes y multimedia | 1–2 | Tabla sin caption/encabezados esperados; enlaces o assets faltantes; catálogo incompleto | Fichas B, fixtures versionados y comandos HTTP; pruebas de navegación y recursos, codecs por navegador, enlaces internos y rutas correctos. |
| 4 | Bloque C: formularios, tipos, validación y accesibilidad | 1–3 | Label no asociado, radio sin exclusión o GET sin campos esperados; faltan fichas | Contenido C, controles probados, validación local, ejemplo de GET y receptor POST si se publica; pruebas de nombre accesible, teclado, casos inválidos y errores reales. |
| 5 | Bloque D: recursos, interactividad, compatibilidad y práctica integradora | 1–4 | Proyecto no abre agenda, FAQ no cambia estado o variante JS no tiene pasos; fichas ausentes | Fichas D, proyecto local completo y comandos, evidencia Nu, navegación, semántica y accesibilidad; soporte de características modernas por navegador o marcado de limitación. |
| 6 | Spike del motor: runner, Worker, diagnóstico y política de aislamiento | 1; puede iniciarse en paralelo con 2–5 | No se puede renderizar `r1`, alterar `r2`, producir diagnóstico real o repetir sin red; pruebas de evasión fallan | §5 completa con evidencia real: navegador/versión, bytes, p50/p95, trazas, logs, regla/ubicación, seguridad, offline tras preparación. Decisión go/no-go y matriz por familia. No publicar UI integrada si falla. |
| 7 | Integrar perfil HTML básico: panel, render estático, ejecución explícita, borradores y diagnóstico | 6 verde; 1 y contenido A | Botón no prepara texto; cambio no actualiza preview tras run; borrador se pierde; respuesta antigua pisa la nueva | Pruebas del panel, revisión, cancelación, reset, lazy loading, rutas, foco y regresiones de perfiles existentes. Habilitar solo ejemplos básicos acreditados. |
| 8 | Ampliar a enlaces internos, listas/tablas, imágenes simples y controles sin envío | 3–4, 7 | Ejemplo de fragmento/imagen o checkbox falla con recurso local, clic/teclado o aislamiento | Acreditar individualmente; comprobar mapeo de assets, offline, no navegación externa ni envíos, estado inicial al reejecutar. No habilitar familias que no pasen. |
| 9 | Ampliar a interactividad declarativa y medios/recursos seleccionados | 5, 7–8 | Falla details/popover/diálogo declarativo, selección de recurso o cancelación de reproducción | Registrar soporte y variantes reales; ampliar CSP solo si las pruebas lo justifican; mantener proyectos y scripts locales. |
| 10 | Cierre de catálogo, compatibilidad, seguridad, UI y despliegue | 2–9 o decisiones explícitas de dejar familias locales | Rutas faltantes, duplicados de identidad, dependencia no diferida, build roto, CSP incorrecta en preview o regresión SQL/Rust | Inventario completo, tipos, lint, build Docusaurus, verificación de Cloudflare preview y assets versionados, tests UI/regresión en navegadores acordados, checklist de accesibilidad y evidencia de cobertura/pendientes. |

### Estrategia de pruebas y evidencia

- **Contenido:** pruebas unitarias del parser Markdown y contrato; comparar árbol y claves con inventario, textos originales no vacíos, código escapado, referencias, metadatos de modo de práctica, todos los ejemplos con resultado esperado y pasos locales si no están verificados. Comprobar todas las rutas generadas, colisiones y alias de búsqueda. Definir fixtures de error separados.
- **Motor real:** pruebas de navegador con el HTML editado, no mocks de salida. Un test estático comprueba el texto, otro el DOM y otro la acción de teclado/control. Si se usa Playwright, fijar versión de paquete y binarios; registrar por separado pruebas manuales en Safari/iOS. Nu valida archivos de referencia; guardar versión, reglas y diagnóstico para los errores intencionales.
- **Persistencia y aislamiento:** unit tests de revisiones y validación de mensajes; E2E con cambio de herramienta, reload, reset, recuperación de borrador, restricciones de navegación/red y timeout; pruebas adversariales del perfil y CSP real en hosting separado. Simular error de descarga de assets, Worker no disponible y mensajes de otro perfil.
- **Tipos, build y regresión:** ejecutar scripts reales del repo de tipos, lint, unitarios, E2E y build. No inventar nombres de scripts. `npm run` (o comando equivalente del gestor actual) permite inventariarlos; usar el gestor del lockfile. Ejecutar suites SQL/Rust y otros perfiles tras cambios de infraestructura. Verificar que HTML no cambia al abrir fichas de otras herramientas y viceversa.
- **TDD:** guardar evidencia del rojo por falta de comportamiento, después verde con la misma aserción funcional; si falla instalación, navegador o hosting, registrar bloqueo de infraestructura y no contarlo como rojo funcional. En cada punto, incluir commit, archivos modificados, comandos, versiones, fecha, casos esperados, resultados observados y pendientes. Propuesta de ubicación: `verification/html-point-<n>.md`.

Métricas de cierre del SDD: 100% de fichas del inventario publicado en los cuatro bloques o recorte explícitamente acordado; cero enlaces internos rotos; 100% de ejemplos integrados respaldados por evidencia identificable; cero solicitudes no autorizadas en suite adversarial de los perfiles acreditados; build y regresiones verdes. Son criterios futuros, no resultados de esta redacción.

## 8. Decisiones pendientes y referencias

### Decisiones abiertas

| Decisión | Evidencia que la resuelve | Impacto |
| --- | --- | --- |
| Forma exacta de claves/metadata y rutas del parser AllDoc | Revisar `guia-apuntes-herramientas.md`, `specs/` y generador; fixture real | 1; bloquea congelar rutas, no el borrador del temario. |
| Reutilización de práctica y nombres de archivos/interfaces | Revisar `practice-sdd.md`, SDD SQL/Rust y código actual | 6–7; mantener perfiles existentes. |
| Render fuente original o proyección segura | Prueba de parser diferencial, CSP, escape, navegación y resultado editado | 6; define qué ejemplos admiten vista previa sin alterar el significado. |
| Linter y parser, versiones y reglas | Comparación de diagnósticos contra Nu, tamaño, Worker sin Node y licencia | 6–7; si falla, mantener validación externa sin afirmar diagnóstico integrado. |
| CSP, origen real, caché y ruta de assets | Headers reales en preview Cloudflare, trazas de red bloqueada, prueba de mensajes | 6–10; bloquea habilitar práctica. |
| Formularios y medios | Prueba de controles y validación sin envío; codecs, assets y cancelación | 8–9; los no acreditados quedan locales. |
| JS/CSS arbitrario y proyectos multipágina integrados | SDD de perfil web compartido, aislamiento y límites de ejecución demostrables | Fuera del alcance inicial; no bloquear publicación de HTML. |
| Navegadores mínimos y presupuesto | Política existente, matriz de dispositivos y mediciones de §5 | 6–10; no anunciar soporte o tiempos no medidos. |
| Cobertura avanzada (`search`, popover, invocadores, Shadow DOM, variantes de select, microdata) | Revisar MDN por característica y WHATWG; pruebas reales; decidir demanda de consulta | 5/9/10. Microdata, select personalizable y APIs avanzadas se reservan para extensión del catálogo; no presentarlos como ya cubiertos exhaustivamente. |
| Libro y referencias internas no disponibles | Obtener edición/capítulos del libro y los documentos AllDoc citados en la guía | Puede ajustar temario o integración; no bloquea este SDD de propuesta. |

### Fuentes consultadas y trazabilidad

Material principal adjunto:

- `guia-sdd-lenguajes.md` — guía de estructura, tecnologías, navegación, práctica y TDD. Los archivos `sql-sdd.md`, `rust-sdd.md`, `verification/rust-point-6.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md` y `practice-runtime-deployment.md` solo se conocen por las referencias de la guía; no se han inspeccionado sus contenidos.
- `programacion-web-html-css-javascript (1).pdf` — Miguel Angel Ortuño Pérez, Universidad Rey Juan Carlos, abril de 2026, CC BY-SA 4.0. Capítulo 1, páginas físicas 5–35, y fragmentos de CSS/Bootstrap/JS relevantes para límites del temario. Ver mapa y correcciones en §1. Se conservan términos y progresión, no se copian las explicaciones ni ejercicios. Si en implementación se incorporan materiales derivados, mantener atribución y condiciones aplicables de licencia.
- `fuentes-para-hacer-crawl-y-scrap.txt` — seis enlaces contrastados individualmente. No se ejecutó un crawl completo de los sitios; se revisaron las portadas/índices y referencias técnicas seleccionadas.

| Fuente | Edición / acceso | Uso |
| --- | --- | --- |
| [WHATWG HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 27-11-2026 según portada consultada | Norma de referencia; [sintaxis](https://html.spec.whatwg.org/multipage/syntax.html), [DOM y modelos](https://html.spec.whatwg.org/multipage/dom.html), [metadatos](https://html.spec.whatwg.org/multipage/semantics.html), [formularios](https://html.spec.whatwg.org/multipage/forms.html), [iframe](https://html.spec.whatwg.org/multipage/iframe-embed-object.html), [obsolescencia](https://html.spec.whatwg.org/multipage/obsolete.html). Fijar enlace de snapshot/commit en implementación para reproducir reglas. |
| [MDN HTML (es)](https://developer.mozilla.org/es/docs/Web/HTML) y [referencia de elementos](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements) | Documentación web viva consultada 29-11-2026 | Catálogo, semántica, nombres técnicos; consultar tablas de compatibilidad y globales por ficha en implementación. |
| [web.dev Learn HTML](https://web.dev/learn/html/welcome?hl=es) | Portada actualizada 08-09-2022, consultada 29-11-2026 | Secuencia y ampliación de accesibilidad, formularios, medios y componentes. |
| [LenguajeHTML.com](https://lenguajehtml.com/html/) | Índice consultado 29-11-2026, sin edición fija verificada | Cobertura en español, atributos y elementos modernos; contrastar cada característica con norma/MDN. |
| [web.dev Learn Responsive Design](https://web.dev/learn/design/welcome?hl=es) | Portada consultada 29-11-2026 | Contexto de imágenes adaptables, viewport, accesibilidad e internacionalización. |
| [Diseño de Interfaces Web — unidades](https://interfacesweb.github.io/unidades/) | Índice de Pedro Prieto consultado 29-11-2026, CC BY-SA 4.0 | Delimitación de planificación, CSS, Bootstrap e interacción; no utilizado como referencia normativa HTML. |
| [El gran libro del diseño web](https://freeditorial.com/es/books/el-gran-libro-del-diseno-web) | Ficha editorial visible, fechada 26-08-2026 | Consulta limitada a descripción general; texto/autoría/edición del libro no verificados. No fundamenta afirmaciones técnicas. |
| [MDN iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe), [srcdoc](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/srcdoc), [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage), [CSP sandbox](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/sandbox) | Documentación web viva | Fundamentan elección de aislamiento, límites de origen y mensajes; no demuestran integración en AllDoc. |
| [HTML-validate: browser](https://html-validate.org/dev/running-in-browser.html), [parse5](https://parse5.js.org/), [Nu HTML Checker](https://validator.github.io/validator/), [CodeMirror lang-html](https://github.com/codemirror/lang-html) | Documentación de proveedores consultada; versiones exactas por fijar | Candidatos de lint, parser, validación CI y editor; pruebas del punto 6 para decidir configuración y compatibilidad. |

Referencias adicionales a verificar durante implementación: [WAI Tutorials](https://www.w3.org/WAI/tutorials/) para nombres accesibles, imágenes, formularios y tablas; [Web Platform Tests](https://github.com/web-platform-tests/wpt) para casos interoperables; [MDN compatibilidad](https://github.com/mdn/browser-compat-data) para inventario reproducible de soporte. No se han recorrido estos repositorios ni todos los subcapítulos de las referencias web; las fichas deberán citar el apartado específico al implementarse.

**Evidencia de ejecución:** ninguna ejecución de AllDoc ni del motor de práctica se realizó al redactar este SDD. No se ha comprobado el repositorio, el despliegue, el tamaño de bundles ni los tiempos. No hay ejemplos habilitados por esta propuesta. Se han documentado resultados esperados, fuentes, decisiones y pruebas que deberán pasar antes de cada implementación. La ausencia de los archivos internos y del texto completo del libro queda registrada; no se ha sustituido por supuestas decisiones previas.
