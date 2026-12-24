# G8 · Excel · Funciones financieras y presupuestos

Grupo reescrito · Node 22.24.0 · Base `ee56408a` · [Registro de Excel](G8-excel.md) · [Criterios de revisión](../../contenido/07-didactica.md#8-revisión-de-cada-ficha)

## Alcance

La auditoría inicial con `npm run content:audit -- excel/funciones-financieras-y-presupuestos` indicó 5 fichas pendientes por `plantilla: curso`. Se compararon las claves de los ejemplos, las rutas, el orden y las palabras de búsqueda con la base. Se conservaron en las 5 fichas que ya existían, salvo los títulos que se indican abajo; cinco son nuevas. La generación actualizó el curso, los módulos de lectura, el catálogo y las páginas de documentación.

§4 pide un concepto por ficha, y tres fichas tenían dos. Se separaron: «NPV e IRR» es ahora «NPV», y nace «IRR», en el orden 35. «XNPV y XIRR» es «XNPV», y nace «XIRR», en el 45. «Presupuesto y forecast» es «Presupuesto», y nace «Proyección de cierre», en el 55. Las cinco fichas de antes conservan su ID, su orden, las claves de sus ejemplos y todas sus palabras de búsqueda.

PMT y NPV usaban la tasa y el descuento sin explicarlos. Nacen dos fichas previas: «Tasa de interés», en el orden 15, y «Valor presente», en el 18.

Cambian dos ejemplos. «Descontar un flujo» pasa a «Valor presente», que es donde se enseña; el de «Funciones financieras y presupuestos» es ahora «Anotar los flujos del horno». «Consolidar presupuesto» es «Comparar el plan con lo real», porque la ficha ya no consolida nada.

El lector trabaja en un libro nuevo, dinero.xlsx, y casi todas las fichas siguen la misma compra: un horno de 1200 que deja 750 al año durante dos años. Los ejemplos que Excel solo muestra con varias celdas eran una frase con datos para copiar. Ahora son una hoja dibujada, con sus fórmulas.

La prueba «las N variantes de excel conservan su salida real» de `tests/excel-engine.test.ts` cuenta los ejemplos ejecutables de las fichas originales. Eran 135 y son 132: cuatro de las cinco fichas tenían uno, y ahora solo lo tiene PMT. Los de NPV y Presupuesto pasaron a la hoja dibujada, y el de la definición, a «Valor presente». Las tres fichas nuevas con ejemplo ejecutable las cubre la prueba que coteja `_salidas.json`.

Una ficha de otro grupo cambia tres palabras. «Importar una carpeta» ponía «un presupuesto» como ejemplo de archivo distinto, y ese término se enseña aquí, más tarde. Ahora dice «una lista de precios».

No hay maquetas nuevas. Las definiciones se cotejaron con las páginas oficiales que enlaza cada ficha. La de «Proyección de cierre» se leyó en su versión en inglés.

## Revisión de cada ficha

La última columna identifica los criterios aprobados de §8. Cada ficha enlaza su referencia oficial. Se revisaron el vocabulario en el orden de lectura, los ejemplos y sus apoyos visuales, los errores reproducidos y el razonamiento de las dos respuestas.

| Ficha | Concepto | Resultado y comprobación | §8 |
| --- | --- | --- | --- |
| [Funciones financieras y presupuestos](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion.md) | flujo de caja | `300` — La fórmula se calculó en el motor del curso, en una hoja con esas celdas. Python y LibreOffice dan lo mismo. | 1–12 |
| [Tasa de interés](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes.md) | tasa de interés | `0.01 · 12` — El motor del curso da lo mismo. Python y LibreOffice, también. | 1–12 |
| [Valor presente](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente.md) | valor presente | `90.909090909 · 82.644628099` — El motor del curso da lo mismo. Python y LibreOffice, también. | 1–12 |
| [PMT](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/pmt.md) | cuota de préstamo | `-$106.62` — El motor del curso da lo mismo. Python y LibreOffice, también. | 1–12 |
| [NPV](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr.md) | valor presente neto | `$101.65` — La fórmula se calculó en el motor del curso, en una hoja con esas celdas. Python y LibreOffice dan lo mismo. | 1–12 |
| [IRR](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/irr.md) | tasa interna de retorno | `16.26%` — La fórmula se calculó en el motor del curso, en una hoja con esas celdas. Python y LibreOffice dan lo mismo. | 1–12 |
| [XNPV](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/xnpv-y-xirr.md) | valor presente neto con fechas | `94.4776113` — La fórmula se calculó en el motor del curso, en una hoja con esas celdas. Python y LibreOffice dan lo mismo. | 1–12 |
| [XIRR](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/xirr.md) | tasa interna de retorno con fechas | `20.69%` — La fórmula se calculó en el motor del curso, en una hoja con esas celdas. Python y LibreOffice dan lo mismo. | 1–12 |
| [Presupuesto](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/presupuesto-y-forecast.md) | presupuesto | `500` · `350`, con desviaciones de `-100` · `60` · `0` · `-10` · `-150` — Las fórmulas se calcularon en el motor del curso, en una hoja con esas celdas. Python da lo mismo. | 1–12 |
| [Proyección de cierre](../../../content/analisis-de-datos/excel/funciones-financieras-y-presupuestos/proyeccion-de-cierre.md) | proyección de cierre | `1950 · 1800` — El motor del curso da lo mismo. Python y LibreOffice, también. | 1–12 |

## Lectura en frío

Dos lecturas independientes del grupo, con §3 y los prerrequisitos, resolvieron las diez preguntas de «Comprueba» y los diez ejercicios y rehicieron las cuentas. Todas las cifras cuadran. Señalaron un fallo grave: el ejercicio de «XNPV» no decía en qué hoja trabajar y borraba los datos que «XIRR» necesita. Las correcciones que afectaban al lector:

- «XNPV» plantea su ejercicio en una hoja imaginada y avisa de no tocar Fechas. Su «Comprueba» pide devolver la fecha y guardar. El 476.30 se puede rehacer ahora con la cuenta escrita.
- «Tasa de interés» llamaba período al tiempo entre dos pagos, y eso chocaba con «12 % anual». Ahora es el tiempo al que se refiere la tasa.
- «Valor presente» explica el signo ^. Su «Comprueba» repetía un resultado que ya estaba en la ficha y ahora compara 150 hoy con 180 dentro de dos años.
- «PMT» dice qué son los corchetes que muestra Excel, y su pregunta ya no usa «más o menos de la mitad», que tenía dos lecturas.
- «IRR» explica que el 16.26 % se gana sobre el dinero que aún no has recuperado, con la cuenta de cada año. Su ejercicio pide dos tasas que la ficha no había calculado.
- «XIRR» comparaba la tasa con una velocidad, que crece en proporción, y la tasa no lo hace. Ahora se ve con 1.05 × 1.05. También dice por qué IRR muestra 10% y no 9.91%.
- «Presupuesto» afirmaba que el material había subido de precio. Los datos no lo dicen: ahora la ficha separa lo que se ve de lo que hay que averiguar. Aclara también el signo de cada desviación.
- «Proyección de cierre» avisa de que «forecast» nombra dos cosas y explica que marzo no está en la hoja.
- «Funciones financieras y presupuestos» explica qué es una carpeta y dónde guardar el libro, y dice que la columna del año la lee la persona y no la función.

Estas correcciones se comprobaron de nuevo con la auditoría, las cuentas y las pruebas, sin una segunda lectura independiente.

## Verificación

- `npm run content:audit -- excel/funciones-financieras-y-presupuestos` terminó con 10 fichas en el contrato, sin pendientes, errores ni avisos.
- Pasaron `npm run content:validate`, `npm run content:generate`, `npm run content:check`, `npm run typecheck`, `npm run typecheck:tests`. Se comprobaron 5718 archivos.
- Pasaron 103 pruebas con `node --experimental-strip-types --test --test-concurrency=3 tests/excel-*.test.ts tests/content-{audit,chart,flow,maquetas,sheet}.test.mjs tests/practice-examples.test.ts`.
- 4 ejemplos ejecutables cotejados con `_salidas.json` en IronCalc 0.9.1. Se hicieron además 173 comprobaciones: 84 fórmulas en el motor, leídas de las fichas publicadas, y 89 cuentas aparte, en Python. Cubren cada cifra de los ejemplos, las figuras, «Comprueba», «Error frecuente» y los ejercicios.
- Las funciones financieras se repitieron en LibreOffice 24.2.7, con las mismas hojas. Coincidieron todas. No es Excel: confirma las cifras, no los pasos.
- Se dibujaron las 10 páginas en el servidor, sin navegador. Se comprobaron las dos respuestas plegadas, los ejemplos y resultados, las alternativas textuales de las figuras y los enlaces previos. Ninguna tabla ni hoja supera la anchura estimada que cabe en un celular de 390 px, ajustada con las fichas que ya pasaron o fallaron esa prueba. Es una estimación y no sustituye la prueba visual.
- La revisión en Chromium a 390 × 844 y 1280 × 800 se hizo después, en GitHub, con la [ejecución 51667518148](https://github.com/adndvlp/AllDoc/actions/runs/51667518148). Pasó completa, con 834 pruebas. Incluye las 20 lecturas de este grupo, 10 fichas en dos pantallas, y las 8 ejecuciones de práctica.

**Sin verificación en la herramienta**, porque aquí no hay Excel de escritorio:

- Los pasos en la ventana de Excel: guardar y abrir el libro, y el formato de moneda o de porcentaje que PMT, IRR y XIRR ponen solas a la celda. El motor del curso pone formatos parecidos.
- El error de XIRR cuando se cambia el orden de los argumentos. El motor da `#NUM!`; la ficha solo dice que sale un error.

La lectura con principiantes reales sigue a criterio del responsable.

Para revertir el grupo, aplicar `git revert` al commit de esta entrega. Sigue `npm run content:audit -- excel/control-de-calidad-y-conciliacion`.
