> Las fichas se editan en [content/analisis-de-datos/alteryx](../content/analisis-de-datos/alteryx). Este archivo conserva los datos y las fuentes de la versión 1.

# Alteryx

**Clave** `alteryx`

**Área** Análisis de datos (ubicación propuesta; no se ha confirmado el árbol de AllDoc para esta herramienta).

**Resumen** Preparación, combinación, transformación, análisis y automatización de datos mediante workflows visuales.

**Alcance** Fundamentos de Designer, herramientas de entrada/salida, preparación, expresiones, joins, agregación, parsing, ventanas, calidad de datos, métricas de negocio, macros, aplicaciones, In-DB, integraciones, reporting, estadística, modelos, IA, análisis espacial, rendimiento, Server, Alteryx One e ingeniería de datos aplicada. El catálogo cubre el temario profesional acordado por familias de conceptos; no es un diccionario de todos los parámetros, conectores históricos o funciones del producto.

**Entorno** Alteryx Designer Desktop para Windows, documentación oficial `current` consultada para esta entrega. Nombres de herramientas y funciones en inglés, explicaciones en español. Las fichas de Server, cloud, complementos, conectores, modelos y datos geográficos indican requisitos particulares. Algunas herramientas necesitan edición Full, AMP, Predictive Tools, Intelligence Suite u otros complementos. En un entorno distinto, verifica la disponibilidad y las opciones en la ayuda de la versión instalada.

Los ejemplos visuales son pasos de configuración, no código ejecutable en el editor SQLite de AllDoc. Las expresiones se escriben en el editor de la herramienta indicada. Los resultados son **esperados**: se han comprobado los cálculos básicos sobre los datos sintéticos fuera de Designer, pero no se han ejecutado los workflows en una instalación de Alteryx. No uses datos reales ni destinos de producción para estas prácticas.

## Datos compartidos

Crea un Text Input independiente por tabla copiando los campos y filas indicados, o guarda cada bloque en su propio CSV y usa Input Data. Los nombres de las tablas de este documento son etiquetas para identificar las ramas del canvas, no variables SQL. Usa Select después de cada entrada para asignar tipos. Para mantener el contexto de cada ficha, parte de estas fuentes originales salvo que la ficha indique un estado previo.

- Enteros: identificadores, quantity; Int32. Importes: amount, price, unit_price; Fixed Decimal 12.2 (o Double si una herramienta lo requiere). Texto: V_WString con longitud suficiente. Fechas ISO: Date. El marcador `__NULL__` representa un Null real: importa como texto y aplica Formula `IF [country] = "__NULL__" THEN Null() ELSE [country] ENDIF` al campo country; verifica con IsNull que Diego sea el único nulo.
- Relaciones: clientes.customer_id → pedidos.customer_id; pedidos.order_id → items.order_id; productos.product_id → items.product_id. Cada ID de la tabla principal es único; las relaciones son 1:N. Los importes de los pedidos coinciden con la suma de quantity × unit_price de sus líneas; los precios de catálogo no son necesariamente los precios de venta.
- Los resultados en tablas se presentan sin orden garantizado, salvo que se indique Sort. En ejemplos con campos generados por herramientas, puedes renombrarlos con Select según la etiqueta citada. Las salidas T/F, L/J/R y U/D se refieren a anchors de herramientas.

**clientes**

```csv
customer_id,name,country,signup_date
1,Ana,Mexico,2026-01-10
2,Luis,Mexico,2026-02-15
3,Marta,Spain,2026-02-20
4,John,USA,2026-03-01
5,Sofia,Spain,2026-04-12
6,Diego,__NULL__,2026-06-18
```

**pedidos**

```csv
order_id,customer_id,amount,order_date,status
101,1,100,2026-08-01,completed
102,1,200,2026-08-15,completed
103,2,300,2026-08-20,completed
104,2,250,2026-09-01,cancelled
105,3,150,2026-09-05,completed
106,4,400,2026-09-10,completed
107,5,50,2026-09-11,cancelled
108,4,350,2026-09-12,completed
```

**productos**

```csv
product_id,product_name,category,price
1,Desk,Furniture,100
2,Mouse,Electronics,50
3,Monitor,Electronics,100
```

**items**

```csv
item_id,order_id,product_id,quantity,unit_price
1,101,1,1,100
2,102,2,2,50
3,102,1,1,100
4,103,3,3,100
5,104,1,1,250
6,105,2,3,50
7,106,1,2,100
8,106,3,2,100
9,107,2,1,50
10,108,3,1,350
```

**leads**

```csv
lead_id,email,source
1,ana@example.com,ads
2," ANA@EXAMPLE.COM ",ads
3,ana@example.com,referral
4,luis@example.com,organic
5,marta@example.com,ads
6,marta@example.com,referral
```

Para leads, conserva los espacios extremos del email de la fila 2 (si el lector los recorta automáticamente, añádelos mediante Formula antes de practicar limpieza). La fila 2 tiene mayúsculas y espacios; las filas 5 y 6 comparten email pero no source.

**tiendas_geo** (Double para coordenadas; grados decimales WGS84, longitudes negativas al oeste)

```csv
store_id,longitude,latitude
A,-99.13,19.43
B,-99.13,19.53
```

**modelo_lineal** (x e y numéricos)

```csv
x,y
1,3
2,5
3,7
4,9
5,11
6,13
7,15
8,17
```

**modelo_clases**: crea con Generate Rows x entero desde 1 hasta 20 (inicio 1, condición `[x] <= 20`, incremento `[x]+1`). Formula: `id=[x]` (Int32), `clase=IF [x] <= 10 THEN "bajo" ELSE "alto" ENDIF` (V_String). Para los ejemplos con partición fija, reserva x=4,8,14,18 como prueba; usa las 16 filas restantes para entrenar. Para puntuar x=2 y x=19 en un ejemplo de predicción ilustrativa, crea una entrada nueva con x de esos valores; no se presentan como prueba independiente del modelo.

**serie_mensual**: Generate Rows con n desde 0 hasta 35 (Int32). Formula crea `mes` (Date) con `DateTimeAdd("2023-01-01", [n], "months")` y `ventas` (Double) con `100 + 2*[n] + IIF(Mod([n],12)=11,20,0)`. Conserva mes y ventas, ordena por mes. Es una serie sintética mensual de 36 filas con tendencia y un pico anual.

**ab_prueba**: tabla mínima para el cálculo descriptivo; no representa una muestra válida para inferencia causal.

```csv
grupo,periodo,ventas
control,pre,100
control,post,105
tratamiento,pre,100
tratamiento,post,120
```

Otros ejemplos indican sus registros y preparación local. Los modelos predictivos, integraciones y servicios externos pueden requerir muestras oficiales adicionales y configuración de entorno.

## Fuentes

Documentación oficial utilizada como referencia del comportamiento de Designer, diferencias de entorno y disponibilidad. Los datos y escenarios de práctica son sintéticos, redactados para estas fichas; los cálculos deterministas se derivan de esos datos.

- [Designer Tools List](https://help.alteryx.com/designer/current/en/tools/designer-tools-list.html) — inventario oficial, categorías, nombres XML, disponibilidad Basic/Full y herramientas que requieren complementos. Incluye conectores, herramientas Laboratory, geográficas, predictivas y de desarrollo.
- [Tools](https://help.alteryx.com/designer/current/en/tools.html) — herramientas y conexiones del canvas.
- [Functions](https://help.alteryx.com/designer/current/en/functions.html) y [Functions: Quick Reference](https://help.alteryx.com/designer/current/en/functions/functions--quick-reference.html) — sintaxis de expresiones, operadores, conversiones, funciones de texto, fechas y nulos.
- [Conditional Functions](https://help.alteryx.com/designer/current/en/functions/conditional-functions.html) — IF, IIF y Switch.
- [DateTime Functions](https://help.alteryx.com/current/en/designer/functions/datetime-functions.html) — formatos y operaciones de fecha.
- [Preparation](https://help.alteryx.com/designer/current/en/tools/preparation.html) — herramientas de selección, filtros, muestreo, preparación y ranking.
- [Join Tool](https://help.alteryx.com/current/designer/join-tool) — coincidencias, anchors, tipos y configuración.
- [Summarize Tool](https://help.alteryx.com/designer/current/en/tools/transform/summarize-tool.html) y [Summary Processes](https://help.alteryx.com/designer/current/en/tools/transform/summarize-tool/summary-processes.html) — agrupaciones, conteos, estadística y concatenación.
- [Transform](https://help.alteryx.com/designer/current/en/tools/transform.html) — Cross Tab, Transpose, Count Records y demás transformaciones.
- [Multi-Row Formula](https://help.alteryx.com/current/en/designer/tools/preparation/multi-row-formula-tool.html) — filas vecinas, creación de campos y agrupación.
- [Rank Tool](https://help.alteryx.com/designer/current/en/tools/preparation/rank-tool.html) — reglas de ranking y requisito de AMP.
- [Developer](https://help.alteryx.com/designer/current/en/tools/developer.html) y [Dynamic Rename](https://help.alteryx.com/designer/current/en/tools/developer/dynamic-rename-tool.html) — herramientas dinámicas, pruebas, código e integraciones.
- [Workflow Configuration](https://help.alteryx.com/designer/current/en/workflows/workflow-configuration.html) — configuración de runtime, tipos de workflow y parámetros.
- [Macros](https://help.alteryx.com/designer/current/en/apps-and-macros/macros.html), [Batch Macro](https://help.alteryx.com/designer/current/en/apps-and-macros/macros/batch-macro.html) e [Iterative Macro](https://help.alteryx.com/current/en/designer/apps-and-macros/macros/iterative-macro.html) — contratos, repetición por lotes e iteración.
- [Analytic Apps](https://help.alteryx.com/designer/current/en/apps-and-macros/analytic-apps.html) e [Interface Designer](https://help.alteryx.com/designer/current/en/apps-and-macros/interface-designer-window.html) — interfaz, pruebas y parámetros.
- [Alteryx Engine and AMP: Main Differences](https://help.alteryx.com/designer/current/en/workflows/alteryx-amp-engine/alteryx-engine-and-amp--main-differences.html) y [Tool Use with AMP](https://help.alteryx.com/designer/current/en/workflows/alteryx-amp-engine/tool-use-with-amp.html) — orden de registros, herramientas disponibles, compatibilidad y rendimiento.
- [DCM – Designer](https://help.alteryx.com/designer/current/en/tools/dcm---designer.html) y [Get Started with DCM](https://help.alteryx.com/dcm/en/get-started-with-dcm.html) — conexiones y credenciales.
- [Intelligence Suite](https://help.alteryx.com/designer/current/en/tools/alteryx-intelligence-suite.html), [Computer Vision](https://help.alteryx.com/designer/current/en/tools/alteryx-intelligence-suite/computer-vision.html), [Text Mining](https://help.alteryx.com/current/en/designer/tools/alteryx-intelligence-suite/text-mining.html) y [PDF to Text](https://help.alteryx.com/current/en/designer/tools/alteryx-intelligence-suite/computer-vision/pdf-to-text.html) — capacidades, instalación y limitaciones.
- [Server](https://help.alteryx.com/server/current/en/server.html), [Configure Controller and Workers](https://help.alteryx.com/server/current/en/configure/configure-controller-and-workers.html), [Schedule Workflows](https://help.alteryx.com/designer/current/en/workflows/schedule-workflows.html) y [Server API Overview](https://help.alteryx.com/developer-help/en/apis/server-api-overview.html) — publicación, ejecución, arquitectura, programación y API.
- [Alteryx One Capability Reference](https://help.alteryx.com/platform/en/alteryx-editions/capability-reference.html), [Workspace Execution](https://help.alteryx.com/platform/en/getting-started-with-alteryx-one/workspace-execution.html), [App Builder](https://help.alteryx.com/app-builder/es/app-builder.html) y [Ask Alteryx Supported Tool Recommendations](https://help.alteryx.com/ask-alteryx/en/ask-alteryx-in-designer/ask-alteryx-supported-tool-recommendations.html) — experiencias cloud, licencias y alcance de recomendaciones.
