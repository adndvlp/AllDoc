# G8 · Excel · Funciones numéricas

Grupo completado · Node 26.13.1 · Base `f7aa2c46` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/funciones-numericas` indicó 6 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 6 fichas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

La primera validación del curso detectó un ciclo entre «Formatos de número» y «Funciones numéricas». Se reformuló el ejemplo de 0.4 + 0.4 en `content/_compartidas/hoja-de-calculo/formato-de-numero.md` para explicar la apariencia sin necesitar el concepto posterior. Su única ficha montada se comprobó en los dos tamaños, además de las páginas del grupo. Se contrastaron los pagos en centavos, límites exactos y negativos, las metas de enero y febrero y el reparto por multiplicación y suma del resto.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Funciones numéricas](../../../content/analisis-de-datos/excel/funciones-numericas/definicion.md) | redondeo | `33.33` — 100 entre 3 empieza por 33.333. La tercera cifra decimal es 3. Al ser menor que 5, se conservan los dos primeros decimales sin subir el último. El pago queda en 33.33. | 1–12 |
| [ROUND, ROUNDUP y ROUNDDOWN](../../../content/analisis-de-datos/excel/funciones-numericas/round-roundup-y-rounddown.md) | ROUND | `12.35` · `12.35` · `12.34` — ROUND lleva 12.346 al valor más próximo, 12.35. ROUNDUP lleva 12.341 a 12.35 aunque la diferencia sea solo 0.001. ROUNDDOWN corta 12.349 en 12.34. La práctica web usa A1, A11 y A21. | 1–12 |
| [INT y TRUNC](../../../content/analisis-de-datos/excel/funciones-numericas/int-y-trunc.md) | INT | `-3` · `-2` — INT da -3 porque -2 ya supera a -2.7. La franja empieza en -3 y llega hasta antes de -2. TRUNC conserva el signo y el 2 al quitar la parte decimal. En la web se usan A1 y A11. | 1–12 |
| [ABS y SIGN](../../../content/analisis-de-datos/excel/funciones-numericas/abs-y-sign.md) | ABS | `100` · `-1` — 500 menos 600 da -100. La distancia es 100 y el signo es -1, por lo que faltaron 100. En la práctica se leen en A1 y A11. | 1–12 |
| [CEILING.MATH y FLOOR.MATH](../../../content/analisis-de-datos/excel/funciones-numericas/ceiling-math-y-floor-math.md) | CEILING.MATH | `15` · `10` — La opción superior da 15 etiquetas, tres más de las que necesitas. La inferior da 10 y faltarían dos. En la práctica se muestran en A1 y A11. | 1–12 |
| [MOD y QUOTIENT](../../../content/analisis-de-datos/excel/funciones-numericas/mod-y-quotient.md) | MOD | `3` · `2` — Tres cajas por cinco piezas suman 15. Las otras dos completan las 17 iniciales. La práctica web presenta 3 en A1 y 2 en A11. | 1–12 |

## Lectura en frío

La lectura independiente resolvió las doce preguntas y comprobó las seis secuencias de pasos. Faltaba decir que la barra divide y en qué orden restar la meta de lo logrado. Se aclararon ambos puntos y se colocó la acción de pulsar Entrar después de la primera fórmula. Se verificó en el navegador que «Argumentos y funciones» queda enlazada desde ABS y SIGN y desde MOD y QUOTIENT.

## Verificación

- `npm run content:audit -- excel/funciones-numericas` terminó con 6 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5678 archivos.
- Pasaron 69 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 6 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se probaron además 30 casos de control.
- Playwright recorrió las 6 páginas en Chromium a 390 × 844 y 1280 × 800. Se abrieron las dos respuestas, se comprobaron los enlaces previos, las alternativas textuales, el espacio horizontal y la navegación. Las 12 vistas pasaron sin errores ni carga anticipada del motor. Se comprobaron las fórmulas y las respuestas de las celdas en 12 ejecuciones de práctica.

La interacción en Excel de escritorio queda sin verificación en la herramienta. La comprobación de cálculo corresponde al motor de la práctica. La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/fechas-y-horas`.
