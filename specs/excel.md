> Las fichas se editan en [content/analisis-de-datos/excel](../content/analisis-de-datos/excel). Este archivo conserva los datos y las fuentes de la versión 1.

# Excel

**Clave** `excel`

**Área** Análisis de datos (ubicación propuesta)

**Resumen** Organiza, limpia, cruza y analiza datos con fórmulas, tablas, visualizaciones y herramientas de Excel.

**Alcance** Temario amplio de referencia para Data Analyst / Business Analyst Jr, desde hojas y fórmulas hasta análisis, modelado, reporting y automatización. Incluye introducciones aplicadas a Power Query, Power Pivot, DAX y automatización; no pretende enumerar todas las funciones especializadas ni sustituir sus propios temarios.

**Entorno** Excel de Microsoft 365 de escritorio para Windows como referencia. Se señalan las funciones modernas y las prestaciones que requieren complementos o una plataforma compatible. Las fórmulas usan nombres ingleses, coma como separador de argumentos y punto decimal. En instalaciones en español, por ejemplo, `SUM` = `SUMA`, `IF` = `SI`, `XLOOKUP` = `BUSCARX`, `FILTER` = `FILTRAR`; usa los nombres y separadores de tu instalación (frecuentemente `;` y coma decimal). Consulta el listado oficial en español del anexo. Los resultados son esperados, no salidas ejecutadas en Excel.

## Datos compartidos

Crea un libro `.xlsx` con las hojas siguientes. Copia cada tabla desde A1 con sus encabezados. Las letras indican columnas, no forman parte del encabezado. Introduce las fechas como fechas reales (por ejemplo, con `=DATE(2026,1,5)` si el texto ISO no se reconoce), y los importes y cantidades como números. Las celdas indicadas como vacías deben estar realmente vacías.

**Sales** (una fila por pedido, un producto por pedido; importes en una única moneda ficticia):

| A: order_id | B: order_date | C: customer_id | D: product_id | E: quantity | F: unit_price | G: status | H: channel | I: amount |
| --- | --- | --- | --- | ---: | ---: | --- | --- | ---: |
| 101 | 2026-01-05 | C1 | P1 | 2 | 100 | completed | Online | 200 |
| 102 | 2026-01-10 | C2 | P2 | 1 | 300 | completed | Store | 300 |
| 103 | 2026-01-20 | C1 | P2 | 2 | 300 | cancelled | Online | 600 |
| 104 | 2026-02-02 | C3 | P1 | 3 | 100 | completed | Online | 300 |
| 105 | 2026-02-05 | C2 | P3 | 2 | 50 | completed | Store | 100 |
| 106 | 2026-02-05 | C1 | P3 | 4 | 50 | completed | Online | 200 |
| 107 | 2026-02-10 | C4 | P2 | 1 | 300 | pending | Store | 300 |
| 108 | 2026-02-15 | C3 | P3 | 2 | 50 | completed | Online | 100 |

**Customers** (una fila por cliente):

| A: customer_id | B: name | C: country |
| --- | --- | --- |
| C1 | Ana | Mexico |
| C2 | Luis | Mexico |
| C3 | Marta | Spain |
| C4 | Leo | |
| C5 | Eva | Mexico |

**Products** (una fila por producto):

| A: product_id | B: product_name | C: category | D: price |
| --- | --- | --- | ---: |
| P1 | Mouse | Electronics | 100 |
| P2 | Monitor | Electronics | 300 |
| P3 | Cable | Accessories | 50 |

**Targets** (metas de venta completada por mes):

| A: month | B: target | C: actual |
| --- | ---: | ---: |
| 2026-01-01 | 600 | 500 |
| 2026-02-01 | 650 | 700 |

**Leads** (registros deliberadamente repetidos):

| A: lead_id | B: email | C: source |
| --- | --- | --- |
| 1 | ana@example.com | Ads |
| 2 | luis@example.com | Organic |
| 3 | ana@example.com | Referral |
| 4 | eva@example.com | Ads |
| 5 | ana@example.com | Ads |

**Preparación común:** convierte cada rango en tabla de Excel con encabezados (Insertar > Tabla) y nómbralas `tSales`, `tCustomers`, `tProducts`, `tTargets`, `tLeads` en Diseño de tabla. Si estás estudiando las fichas de fundamentos, puedes comenzar con rangos y convertirlos cuando llegues al grupo Tablas. Crea también una hoja `Scratch` vacía. Las relaciones son `Sales.customer_id → Customers.customer_id` y `Sales.product_id → Products.product_id`; ambas de muchos a uno. El precio de venta en Sales es el histórico, no necesariamente el precio de catálogo.

**Uso:** salvo indicación distinta, escribe las fórmulas en celdas vacías de Scratch. Los ejemplos son independientes; restaura los datos originales antes de otro ejemplo que modifique una tabla, filtro o formato. Cuando se indique una celda de Sales, escribe allí o en la copia indicada. Para matrices dinámicas deja libre el área de salida y usa celdas fuera de tablas. Para prácticas de interfaz que alteran datos usa una copia. Una fórmula sin `=` en DAX, M, VBA o TypeScript sigue las reglas de su propio entorno, no las de la hoja.

**Controles del dataset:** 8 pedidos, 6 completados, 1 cancelado y 1 pendiente; importe de todos los pedidos 2100; ventas completadas 1200 (enero 500, febrero 700); 4 clientes con pedidos, 3 con pedidos completados y 1 sin pedidos. Los ejemplos llaman venta al importe completado salvo que se especifique otro alcance.


## Fuentes

Documentación oficial consultada para las familias de funciones, compatibilidad y comportamiento de Excel. Los ejemplos y datos de este documento son propios; sus resultados son esperados.

- [Funciones de Excel (orden alfabético, inglés)](https://support.microsoft.com/en-us/excel/excel-functions-alphabetical): sintaxis, categorías, disponibilidad por versión y enlaces individuales para funciones de hoja.
- [Funciones de Excel (orden alfabético, español)](https://support.microsoft.com/es-es/excel/excel-functions-alphabetical): nombres localizados y referencias individuales.
- [Funciones por categoría](https://support.microsoft.com/es-es/excel/excel-functions-by-category): clasificación de funciones matemáticas, texto, estadísticas, fechas, financieras, búsqueda y lógica.
- [Nombres en fórmulas](https://support.microsoft.com/en-us/excel/get-started/define-and-use-names-in-formulas): rangos con nombre.
- [Referencias estructuradas](https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables): tablas, columnas y referencia de fila actual.
- [XLOOKUP](https://support.microsoft.com/en-gb/excel/functions/xlookup-function): argumentos y ausencia en Excel 2016/2019.
- [Matrices dinámicas y derrame](https://support.microsoft.com/en-us/excel/dynamic-array-formulas-and-spilled-array-behavior): operador de derrame, restricciones dentro de tablas y comportamiento.
- [Matrices dinámicas frente a CSE](https://support.microsoft.com/en-us/excel/dynamic-array-formulas-vs-legacy-cse-array-formulas): diferencias de introducción y expansión.
- [FILTER](https://support.microsoft.com/en-us/excel/functions/filter-function): condiciones booleanas y compatibilidad.
- [LAMBDA](https://support.microsoft.com/es-es/excel/functions/lambda-function): creación de funciones y versiones.
- [Ordenar](https://support.microsoft.com/en-us/excel/sort-data-in-a-range-or-table-in-excel) y [filtrar](https://support.microsoft.com/en-us/excel/get-started/filter-data-in-a-range-or-table-in-excel): manipulación de registros.
- [Valores únicos y duplicados](https://support.microsoft.com/en-us/excel/get-started/filter-for-unique-values-or-remove-duplicate-values): filtrado y eliminación.
- [Formato condicional](https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel): reglas, formatos y visualización.
- [Tablas dinámicas](https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data): creación, campos y origen.
- [Power Query en Excel](https://support.microsoft.com/es-es/excel/about-power-query-in-excel): disponibilidad y diferencias de plataforma.
- [Crear, cargar o editar consultas](https://support.microsoft.com/en-us/excel/create-load-or-edit-a-query-in-excel-power-query): consultas y destinos de carga.
- [Power Query en Mac](https://support.microsoft.com/en-us/excel/import-and-shape-data-in-excel-for-mac-power-query): importación, actualización y diferencias del entorno.
- [Power Query y Power Pivot](https://support.microsoft.com/es-es/excel/learn-to-use-power-query-and-power-pivot-in-excel): capacidades y compatibilidad.
- [Modelo de datos](https://support.microsoft.com/en-us/excel/create-a-data-model-in-excel): relaciones y tablas dinámicas multitabla.
- [Introducción a DAX](https://learn.microsoft.com/es-es/dax/dax-overview): medidas, columnas, contextos y relación con Power Pivot.
- [Análisis de hipótesis](https://support.microsoft.com/es-es/excel/introduction-to-what-if-analysis): escenarios, Buscar objetivo y tablas de datos.
- [Solver](https://support.microsoft.com/es-es/excel/define-and-solve-a-problem-with-solver): optimización, objetivos y restricciones.
- [Analysis ToolPak](https://support.microsoft.com/es-es/excel/use-the-analysis-toolpak-to-perform-complex-data-analysis): regresión y otros procedimientos.
- [VBA frente a Office Scripts](https://learn.microsoft.com/es-es/office/dev/scripts/resources/vba-differences): plataformas, diferencias de ejecución y automatización.
- [Office Scripts](https://learn.microsoft.com/es-es/office/dev/scripts/overview/excel): creación, ejecución e integración con Power Automate.
- [Requisitos de Office Scripts](https://learn.microsoft.com/en-us/office/dev/scripts/testing/platform-limits): restricciones de plataforma, cuenta y ejecución.
