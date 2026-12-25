# G8 · Google Sheets · Referencias

Grupo reescrito · Node 22.24.0 · Base `edf6daab` · [Registro de Google Sheets](G8-google-sheets.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- google-sheets/referencias` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían; 1 es nueva. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y el grupo pasa de cinco fichas a seis:

- «Referencias» separa lo que se escribe dentro de una fórmula, como el 2 de `=Ventas!J2*2`, de lo que se lee de una celda. Conserva su ejemplo y el botón Probar. Su «Para recordar» hablaba del signo `$`, que se enseña más adelante: ya no lo menciona.
- «Referencias a otra hoja» es nueva y cumple lo que anunció el grupo anterior. Explica cuándo el nombre de una hoja va entre comillas simples y dónde está esa tecla.

Las otras cuatro siguen en el mismo orden. «Relativas» copia hacia abajo y hacia la derecha. «Absolutas» fija una celda con `$`. «Mixtas» llena una tabla con una sola fórmula. «Rangos con nombre» sustituye `$B$1` por un nombre.

El lector hace los ejemplos en un archivo propio, Papelería, que crece de una ficha a la siguiente. Para eso «Autorrelleno», del grupo anterior, ahora explica cómo crearlo: los pasos, el nombre del archivo y el de la pestaña Compra. Antes decía solo que hacía falta una hoja vacía.

Conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda.

Hay una maqueta nueva, `google-sheets-rangos-con-nombre`, que dibuja el panel Rangos con nombre: el título, los dos recuadros y los botones Cancelar y Listo. Tiene su prueba y su línea en el formato.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Referencias](../../../content/analisis-de-datos/google-sheets/referencias/definicion.md) | constante | `400` — 200 de J2 por la constante 2 | 1–12 |
| [Referencias a otra hoja](../../../content/analisis-de-datos/google-sheets/referencias/otra-hoja.md) | referencia a otra hoja | C2 muestra `25` y D2, `75`: 3 unidades por el precio 25 de Precios 2026 | 1–12 |
| [Relativas](../../../content/analisis-de-datos/google-sheets/referencias/relativas.md) | referencia relativa | Precios `25`, `6` y `9`; importes `75`, `60` y `36`: cada copia lee la fila siguiente de Precios 2026<br>`8`, `7` y `6` — cada copia suma la columna siguiente | 1–12 |
| [Absolutas](../../../content/analisis-de-datos/google-sheets/referencias/absolutas.md) | referencia absoluta | `20`, `60` y `40` — 1, 3 y 2 por los 20 paquetes de B1 | 1–12 |
| [Mixtas](../../../content/analisis-de-datos/google-sheets/referencias/mixtas.md) | referencia mixta | `20`, `40`, `30` y `60` — 2 y 3 por 10 y 20 | 1–12 |
| [Rangos con nombre](../../../content/analisis-de-datos/google-sheets/referencias/rangos-con-nombre.md) | rango con nombre | `20`, `60` y `40` — el nombre lee B1, igual que `$B$1` | 1–12 |

## Lectura en frío

Salió en el sorteo de Google Sheets, así que lleva dos lecturas independientes, con §3 y los prerrequisitos. Una leyó como principiante y otra como revisor. Las dos resolvieron los seis «Comprueba» y los seis ejercicios y rehicieron las cuentas. Todas las cifras coinciden. Señalaron un fallo que cortaba el paso: cinco fichas trabajan en el archivo Papelería, dos de ellas en su hoja Compra, y ninguna decía cómo crearlos. Se corrigió en su origen, «Autorrelleno».

Otras correcciones:

- «Referencias a otra hoja» distingue la comilla simple de la tilde y de la comilla doble.
- «Relativas» avisa de que la copia reemplaza el 5 y el 8 escritos a mano, y explica Ctrl + C y Ctrl + V.
- «Absolutas» dice en qué celdas están los datos antes de comparar las dos fórmulas, y dónde está F4.
- «Mixtas» da el orden en que F4 cambia los `$` y explica de dónde sale el 200 del error.
- «Rangos con nombre» dice qué hacer si falta la hoja Paquetes, y cambia el ejercicio, que se podía copiar del ejemplo.

No se adoptaron estas propuestas: dibujar la tabla vacía de «Mixtas», advertir que no se puede arrastrar en diagonal, nombrar el botón «Agregar un rango», que no se pudo comprobar, y hablar de tildes en los nombres. Cómo se ven los códigos de error en español queda para «Vacíos, errores y diagnóstico».

Estas correcciones se comprobaron de nuevo con la auditoría, el motor, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- google-sheets/referencias` terminó con 6 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5741 archivos.
- Pasaron 128 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/google-sheets*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts tests/catalog.test.ts tests/content-{inventory,visual-scope}.test.mjs`.
- 1 ejemplo ejecutable cotejado con `_salidas.json` en IronCalc 0.9.1. Se probaron además 38 casos de control.
- Se dibujaron las 6 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800, con las 2 ejecuciones de práctica, se hizo en GitHub. La ejecución 51841591958, del commit `5f90608c`, pasó completa: 968 comprobaciones, sin fallos ni reintentos, con 339 fichas en celular y en laptop y la práctica de este grupo en los dos tamaños.

**Sin verificación en la herramienta**, porque aquí no hay una cuenta de Google con la que abrir Google Sheets. Las fórmulas y sus copias se ejecutaron en el motor de la práctica. Los pasos y los nombres se tomaron de la ayuda de Google que enlaza cada ficha. Queda por mirar en Google Sheets:

- Que `=Precios 2026!B2` muestre `#ERROR!` en la celda, y no un aviso en una ventana. También si `#ERROR!` y `#NAME?` se ven igual con el idioma en español.
- El orden en que F4 cambia los `$`. La ayuda de Google nombra la tecla, pero no el orden, que se tomó de una guía ajena a Google.
- El panel Rangos con nombre: el botón con el signo más, la equis para cerrarlo y si propone el rango seleccionado.
- Que las comillas aparezcan solas al hacer clic en otra pestaña mientras se escribe una fórmula.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- google-sheets/tipos-y-formatos`.
