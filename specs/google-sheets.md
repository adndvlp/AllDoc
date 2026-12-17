> Las fichas se editan en [content/analisis-de-datos/google-sheets](../content/analisis-de-datos/google-sheets). Este archivo conserva los datos y las fuentes de la versión 1.

# Google Sheets

**Clave** `google-sheets`

**Área** Análisis de datos

**Resumen** Hoja de cálculo colaborativa para limpiar, transformar, consultar y analizar datos, crear reportes y automatizar procesos.

**Alcance** Fundamentos, fórmulas, búsquedas, limpieza, agregaciones, fechas, estadística, matrices, QUERY, tablas dinámicas, visualización, análisis de negocio, colaboración, rendimiento, integraciones y automatización. Las fichas avanzadas complementan el núcleo de analista junior; no constituyen un inventario de todas las funciones especializadas del catálogo oficial.

**Entorno** Google Sheets en navegador de escritorio. Ejemplos con nombres de funciones en inglés, configuración regional Estados Unidos, separador de argumentos coma, decimal punto, zona horaria America/Mexico_City. En otras regiones pueden cambiar los separadores, formatos y nombres; consulta Archivo > Configuración. Los resultados se calcularon o dedujeron para los datos indicados; no se ejecutaron en Google Sheets. Las funciones externas requieren acceso y los menús pueden variar por idioma o edición.

## Datos compartidos

Crea las hojas `Ventas`, `Clientes`, `Productos` y `Practica`. Pega cada bloque tabulado en A1 de la hoja correspondiente. Si queda en una columna, usa Datos > Dividir texto en columnas con tabulador. Las fechas ISO deben ser fechas reales (comprueba con ISNUMBER); si no, conviértelas usando DATE. Mantén los encabezados y las celdas vacías. Cada fila de Ventas representa un pedido de un producto; cada ID de cliente y producto es único en su hoja maestra. Los precios y costos son unitarios, en MXN; solo el estado `completed` cuenta como venta realizada, salvo indicación contraria.

**Ventas (A1:I9)**

```tsv
id	fecha	cliente_id	producto_id	cantidad	precio	costo	estado	canal
101	2026-08-01	1	P1	2	100	60	completed	web
102	2026-08-03	2	P2	1	300	180	completed	store
103	2026-08-05	1	P2	2	300	180	completed	web
104	2026-08-06	3	P1	1	100	60	cancelled	web
105	2026-09-01	2	P1	3	100	60	completed	store
106	2026-09-02	3	P3	2	200	100	completed	web
107	2026-09-02	1	P3	1	200	100	completed	web
108	2026-09-04	4	P2	1	300	180	cancelled	store
```

En `Ventas!J1` escribe `importe`, en J2 `=E2*F2` y copia hasta J9. En K1 escribe `costo_total`, en K2 `=E2*G2` y copia hasta K9. Los importes de J2:J9 son 200, 300, 600, 100, 300, 400, 200, 300; los costos son 120, 180, 360, 60, 180, 200, 100, 180. Hay 8 pedidos, 6 completados por $2,000 y costo de $1,140; el total de todos los pedidos es $2,400.

**Clientes (A1:E6)**

```tsv
id	nombre	pais	alta	email
1	Ana	Mexico	2026-07-01	ana@example.com
2	Luis	Mexico	2026-07-10	luis@example.com
3	Marta	Spain	2026-07-15	marta@example.com
4	John	USA	2026-07-20	john@example.com
5	Diego		2026-07-25	
```

**Productos (A1:D5)**

```tsv
id	nombre	categoria	precio
P1	Mouse	Tech	100
P2	Monitor	Tech	300
P3	Lampara	Home	200
P4	Silla	Home	500
```

Escribe las fórmulas de cada ficha en `Practica!A1`, salvo que se indique otro lugar. Deja libre la zona de salida para fórmulas que devuelven varias celdas y borra los resultados antes de otro ejemplo. Los ejemplos de interfaz que alteran datos se hacen sobre una copia de la hoja indicada, salvo instrucciones explícitas. Una fórmula que referencia `Ventas!J2` lee el importe del primer pedido; los ejemplos con arreglos literales no necesitan datos adicionales. Las fichas que usan fuentes externas indican cómo prepararlas.


## Fuentes

- [Catálogo oficial de funciones de Google Sheets](https://support.google.com/docs/table/25273): sintaxis de funciones, categorías y variantes; referencia para ampliar funciones especializadas.
- [Configuración regional y de cálculo](https://support.google.com/docs/answer/58515) y [formatos numéricos](https://support.google.com/docs/answer/56470): idioma de funciones, región, recálculo y representación.
- [Ordenar y filtrar](https://support.google.com/docs/answer/3540681), [limpieza de datos](https://support.google.com/docs/answer/10098582) y [análisis de datos](https://support.google.com/docs/answer/9330962): operaciones de interfaz.
- [Tablas](https://support.google.com/docs/answer/14239833) y [referencias de tabla](https://support.google.com/docs/answer/15637642): estructura y referencias por nombre.
- [QUERY](https://support.google.com/docs/answer/3093343) y [lenguaje Google Visualization](https://developers.google.com/chart/interactive/docs/querylanguage): cláusulas, tipos, fechas y diferencias con SQL.
- [Funciones con nombre](https://support.google.com/docs/answer/12504534): definición y reutilización de fórmulas.
- [Tablas dinámicas](https://support.google.com/docs/answer/1272900), [formato condicional](https://support.google.com/docs/answer/78413) y [segmentadores](https://support.google.com/docs/answer/9245556): resúmenes, reglas visuales y filtros.
- [Protección de rangos](https://support.google.com/docs/answer/1218656) y [compartir archivos](https://support.google.com/drive/answer/2494822): permisos y límites de protección.
- [Goal Seek](https://support.google.com/docs/answer/9506732): complemento y búsqueda de valor objetivo.
- [IMPORTRANGE](https://support.google.com/docs/answer/3093340), [ingestión de datos](https://support.google.com/docs/answer/12236443), [Connected Sheets](https://support.google.com/docs/answer/9703214) y [conector de Sheets para Looker Studio](https://cloud.google.com/looker/docs/studio/connect-to-google-sheets): fuentes externas.
- [Rendimiento de Sheets](https://support.google.com/docs/answer/11468464) y [optimizar referencias](https://support.google.com/docs/answer/12159115): rangos, dependencias y cálculos.
- [Apps Script para Sheets](https://developers.google.com/apps-script/guides/sheets), [Spreadsheet Service](https://developers.google.com/apps-script/reference/spreadsheet), [funciones personalizadas](https://developers.google.com/apps-script/guides/sheets/functions), [activadores simples](https://developers.google.com/apps-script/guides/triggers), [activadores instalables](https://developers.google.com/apps-script/guides/triggers/installable) y [buenas prácticas](https://developers.google.com/apps-script/guides/support/best-practices): automatización.
- [Sheets API quickstart de Python](https://developers.google.com/workspace/sheets/api/quickstart/python), [referencia REST](https://developers.google.com/workspace/sheets/api/reference/rest), [values.batchUpdate](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/batchUpdate) y [cuotas](https://developers.google.com/workspace/sheets/api/limits): autenticación, operaciones y límites.
- [gspread](https://docs.gspread.org/en/latest/) y [pandas](https://pandas.pydata.org/docs/): bibliotecas externas de Python.
- [Gemini en Google Sheets](https://support.google.com/docs/answer/14356410): asistencia y disponibilidad según cuenta.
