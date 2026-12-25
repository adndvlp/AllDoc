# AllDoc — SDD de autoría en Markdown y fichas para aprender desde cero

**Diseño v1 del 16 de diciembre de 2026 · Base revisada `327e95d` · [Estado de implementación y verificaciones](verification/contenido/README.md)**

## 1. Qué debe poder hacer un autor

Una persona que solo sabe escribir Markdown puede abrir un área, añadir una tecnología, ordenar grupos y publicar una ficha con ejemplos. Puede elegir apoyos visuales y una práctica ya disponible. Una ficha nueva en un grupo existente requiere editar **un solo archivo fuente**. El generador mantiene la navegación, la búsqueda y las páginas de Docusaurus.

El lector que empieza de cero debe poder entender qué está viendo, seguir una acción y comprobar el resultado sin instalar la herramienta. Quien viene a consultar conserva la definición breve, el ejemplo visible y el acceso rápido a la práctica. La referencia de lectura y el resultado de una ejecución se identifican por separado.

**Para escribir contenido** empieza con [las plantillas](../plantillas/README.md). El proyecto ya descubre las fuentes de `content/` y ofrece los comandos `content:list`, `content:validate`, `content:generate`, `content:check` y `content:preview`. Para ampliar el lector o el editor consulta [cómo añadir una extensión](contenido/extensiones.md). Este SDD recoge el diseño, las pruebas de aceptación y la secuencia de migración.

## 2. Cómo implementar una sola entrega con poco contexto

Usa el índice para abrir solo el anexo de la tarea. Cada anexo identifica entradas, archivos, una prueba que debe fallar y una condición observable de cierre. El [formato v1](contenido/formato-v1.md) es la referencia corta para autores.

| Orden | Entregas | Resultado que se podrá verificar | Depende de |
| --- | --- | --- | --- |
| A | [A1–A2 · Inventario y protección](contenido/01-inventario.md) | Una adición legítima pasa, una ruta perdida falla | Repositorio actual |
| B | [B1–B3 · Lectura y validación](contenido/02-lectura.md) | Un árbol de Markdown produce datos o errores con archivo y línea | A1 |
| C | [C1–C4 · Publicación](contenido/03-publicacion.md) | Un área de prueba llega al navegador escribiendo solo Markdown | A2 y B3 |
| D | [D1–D4 · Apoyos visuales](contenido/04-visuales.md) | Excel muestra las celdas y Power BI y Tableau muestran barras | C4 |
| E | [E1–E4 · Práctica intercambiable](contenido/05-practica.md) | Dos tecnologías reutilizan un motor con borradores separados | C4, independiente de D |
| F | [F1–F4 · Migración](contenido/06-migracion.md) | Cada tecnología cambia de fuente con comprobación y reversión propias | D4 y E4 de IronCalc para empezar con Excel |
| G | [G1–G8 · Fichas para aprender desde cero](contenido/07-didactica.md) | Cada tecnología es una ruta que se entiende desde su primera ficha, con maquetas y fichas compartidas montables, y pasa `content:audit` | C4 y D4. G5 requiere la aprobación del responsable |

Dentro de cada anexo se sigue el orden indicado. Las tareas repetibles se ejecutan para **una sola tecnología o proveedor por vez**. Para reanudar, consultar el último registro en `specs/verification/contenido/`. En ausencia de registros se empieza en A1. La tabla describe el plan y los registros documentan el avance real.

### Avance de las ocho fases

| Fase | Prioridad | Estado y referencia |
| --- | --- | --- |
| 1. Contratos y plantillas | Máxima | Disponibles en [Markdown v1](contenido/formato-v1.md) y [plantillas](../plantillas/README.md). |
| 2. Descubrir áreas, tecnologías y fichas | Máxima | Implementado. `npm run content:list` indica dónde añadir cada elemento. |
| 3. Generador y validador comunes | Máxima | Implementados. [C1](verification/contenido/C1.md) comprueba también la recuperación de una escritura interrumpida. |
| 4. Bloques visuales intercambiables | Máxima | Código, tablas, hojas y barras tienen [vistas y validadores independientes](contenido/extensiones.md). |
| 5. Proveedores del editor | Alta | Los [19 perfiles activos](verification/contenido/E4.md) usan el contrato. Dos configuraciones están disponibles para tecnologías nuevas. |
| 6. Pilotos de Excel, Power BI y Tableau | Alta | Los tres cursos se editan en Markdown. Se reescribió un ejemplo visual en cada uno. |
| 7. Migración del resto | Alta | Progresiva. [25 cursos convertidos](verification/contenido/F4.md) y nueve con fichas especializadas que admiten ampliaciones. |
| 8. Fichas desde cero | Máxima | Diseño completo en [G · Fichas para aprender desde cero](contenido/07-didactica.md). [G1](verification/contenido/G1.md) implementa el contrato de ficha y su lectura. [G2](verification/contenido/G2.md) añade fichas compartidas montables y la ruta completa. [G3](verification/contenido/G3.md) añade las maquetas. [G4](verification/contenido/G4.md) añade la auditoría `content:audit`. [G5](verification/contenido/G5.md) escribe la ficha modelo de Excel y sus fichas compartidas, aprobada por el responsable. [G6](verification/contenido/G6.md) completa «Libro, hojas y celdas» con cuatro compartidas nuevas y ajusta el contrato de las maquetas. [G7](verification/contenido/G7.md) añade la capa didáctica de las fichas especializadas, con el bloque `receta`, y la prueba en la definición de Java. G8 reescribe un grupo por entrega. Excel está completo: [su registro](verification/contenido/G8-excel.md) enumera los 37 grupos y [su cierre](verification/contenido/G8-excel-cierre.md) reúne las pruebas del curso entero y lo que sigue pendiente. Sigue Google Sheets: [su registro](verification/contenido/G8-google-sheets.md) enumera los grupos ya publicados. |

### Encargo listo para copiar

```text
Añade una ficha en content/<area>/<tecnologia>/<grupo>/<nombre>.md.
Usa npm run content:list -- <tecnologia>/<grupo> y lee plantillas/ficha.md.
Sigue specs/contenido/07-didactica.md: un solo concepto, todas las secciones y cada término explicado.
Incluye un apoyo visual en la idea intuitiva y en cada ejemplo con su resultado.
Para una tabla, hoja o gráfica consulta solo ese bloque en specs/contenido/formato-v1.md.
Ejecuta npm run content:validate, npm run content:generate y npm run content:check.
Corrige el Markdown si hay errores. Conserva los cambios generados.
```

Para una tarea de arquitectura, usa el identificador del siguiente punto en el [registro](verification/contenido/README.md), lee solo el anexo correspondiente y aplica la regla de entrega. Los cursos que aún no se hayan migrado conservan sus fichas especializadas y admiten [ampliaciones en Markdown](contenido/formato-v1.md#ampliar-un-curso-con-fichas-especializadas).

### Regla común de entrega

1. Localizar los símbolos con el grafo según las instrucciones del proyecto. Revisar los cambios locales y las pruebas afectadas. Evitar cargar cursos completos, archivos generados o todos los SDD en el contexto del modelo.
2. Ejecutar primero la prueba del comportamiento ausente. Registrar el fallo concreto. Para una extracción que conserva comportamiento, fijarlo antes con pruebas de caracterización y demostrar el fallo con una entrada alterada.
3. Implementar el cambio acotado, repetir la prueba y ejecutar las regresiones del anexo. Si cambia TypeScript, añadir `npm run typecheck` y `npm run typecheck:tests`. Si el cambio alcanza al lector, comprobar el navegador. Un error de entorno deja pendiente esa comprobación.
4. Guardar un registro breve en `specs/verification/contenido/<punto>[-<tecnologia>].md` con estado, versión de Node, archivos fuente, prueba inicial, comandos y resultados, pendientes, cómo revertir y siguiente punto. Citar el error útil en vez de copiar salidas masivas. Marcar completado solo al satisfacer el cierre. Las pruebas de un piloto no acreditan los demás.

### Plantilla de continuidad

```markdown
# <punto> · <tecnología si aplica>
Estado <completado, parcial o bloqueado> · Node <versión> · Revisión <base>
- Cambié <archivos y comportamiento>.
- La prueba inicial detectó <fallo reproducible>.
- Ejecuté <comandos y resultados>.
- Queda por verificar <caso concreto o ninguno>.
- Para revertir <cambio aislado que devuelve el comportamiento anterior>.
- Siguiente encargo <punto, anexo y prueba que debe pasar>.
```

Si el registro es parcial o bloqueado, el siguiente encargo retoma el primer caso pendiente del mismo punto. Para una familia ya iniciada, indicar también qué proveedor o curso falta. Un fallo de una herramienta externa no impide avanzar en una entrega independiente.

## 3. Decisiones de diseño

**Las decisiones de C y E quedan tomadas para v1.** El responsable de cada punto puede implementarlo con su anexo y las pruebas indicadas. Si una prueba demuestra que una decisión rompe un contrato vigente, registrar el caso reproducible y corregir la decisión concreta. La implementación puede avanzar sin una revisión arquitectónica adicional.

| Decisión | Regla para implementar | Dónde se comprueba |
| --- | --- | --- |
| Publicación | Compilar en Node antes de Docusaurus. Versionar salidas deterministas y comprobarlas sin escribir en integración continua. | [C1 y C4](contenido/03-publicacion.md) |
| Identidad | Distinguir la tecnología de origen, la ficha y sus ubicaciones. Menú, búsqueda y paginación comparten el mismo índice de rutas. | [C2](contenido/03-publicacion.md#c2--unificar-los-metadatos) |
| Representación | El generador descubre bloques de confianza. React recibe datos validados y vistas con importaciones estáticas. | [C3](contenido/03-publicacion.md#c3--mostrar-una-ficha-de-lectura) |
| Práctica | El Markdown elige una configuración registrada. Cada tecnología posee su perfil y sus borradores. Los alias conservan el perfil de origen. | [E1 y E2](contenido/05-practica.md) |
| Primer proveedor | Reutilizar Pyodide con archivo en blanco y datos vacíos. Trasladar los perfiles históricos uno por uno sin cambiar sus claves. | [E3 y E4](contenido/05-practica.md#e3--primer-motor-compartido-desde-markdown) |

```text
Markdown v1 ── lector y validador ──┐
                                    ├─ catálogo común ── navegación, búsqueda, identidad
Cursos actuales ── adaptadores ─────┤
                                    └─ ficha ── bloques de lectura
                                             └─ práctica opcional ── proveedor
```

| Problema comprobado | Decisión |
| --- | --- |
| La [guía actual](guia-apuntes-herramientas.md) prioriza recordar conceptos. | Para v1 se muestra un ejemplo explicado desde cero. Se conserva la lectura compacta mediante información secundaria desplegable. |
| [33 cursos usan un generador común](../scripts/lib/course-notes.mjs), pero el área y la tecnología todavía se registran en código. [SQL](../scripts/prepare-sql-notes.mjs) sigue otro flujo. | Descubrir fuentes por carpetas. Mantener adaptadores para ambos flujos hasta migrarlos individualmente. |
| Hay documentos cuyo nombre, ID y ruta difieren. SQL y R aparecen en dos áreas con comportamientos distintos. | Separar identidad, ubicación y archivo. Cada ficha tiene un único propietario. Las rutas históricas tienen precedencia sobre las convenciones nuevas. |
| [ConceptNote](../src/components/ConceptNote/index.tsx) ofrece texto y tablas. [ExcelWorkbook](../src/components/ExcelWorkbook/index.tsx) depende de una sesión. | Un bloque de lectura recibe datos inmutables y se renderiza sin abrir el editor. La práctica se carga bajo demanda. |
| El [registro de práctica](../src/practice/registry.ts) ya valida fábricas, pero el panel y el inicio conocen lenguajes concretos. | Extender los contratos actuales y mover decisiones al proveedor por etapas. El autor elige una configuración comprobada mediante una clave. |

Se mantienen Docusaurus, React, TypeScript, el alojamiento estático y el aislamiento de los motores. El código de confianza implementa cada representación o motor una vez. Markdown solo selecciona capacidades registradas. La incorporación de infraestructura remota queda fuera de esta entrega.

## 4. Prueba final de la arquitectura

- Un autor copia cuatro archivos Markdown para un área, una tecnología, un grupo y una ficha inéditos. La portada, menú, enlace directo, búsqueda, favorito y reciente funcionan. Al añadir una segunda ficha solo toca un nuevo `.md` y aparece la paginación.
- El mismo bloque de barras sirve a dos herramientas. Una hoja se puede leer sin iniciar IronCalc. Un bloque nuevo se añade en su propio módulo y el lector común permanece sin condiciones por tecnología.
- Una tecnología nueva selecciona una práctica existente sin modificar el panel. Otra se publica sin práctica. Una configuración desconocida señala el archivo y la línea antes de generar páginas.
- Se puede regresar a la fuente anterior de una tecnología conservando enlaces, favoritos, recientes, borradores y ejemplos ejecutables. Se conservan las pruebas especializadas de [SQL](sql-sdd.md), [práctica](practice-sdd.md) y [navegadores](browser-compatibility-sdd.md).

Estos criterios miden la extensibilidad. La calidad didáctica se comprueba aparte con la auditoría y la revisión de [G](contenido/07-didactica.md).
