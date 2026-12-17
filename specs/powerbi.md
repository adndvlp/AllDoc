> Las fichas se editan en [content/analisis-de-datos/powerbi](../content/analisis-de-datos/powerbi). Este archivo conserva los datos y las fuentes de la versión 1.

# Power BI

**Clave** `powerbi`

**Área** Análisis de datos (ubicación propuesta en AllDoc).

**Resumen** Prepara datos, construye modelos semánticos, calcula métricas con DAX y diseña, publica y mantiene informes interactivos.

**Alcance** Power BI para Data Analyst y Business Analyst Jr: preparación con Power Query y M, modelado relacional, DAX, visualización, análisis, publicación, seguridad y actualización. Incluye extensiones de rendimiento, desarrollo y Fabric como referencia avanzada. Se toma como referencia el temario PL-300 del 20 de abril de 2026, sin convertirlo en una lista de requisitos universales de contratación ni en un catálogo de todas las funciones DAX/M.

**Entorno** Power BI Desktop para Windows, Power BI Service en navegador y, cuando se indique, Microsoft Fabric, Report Builder o herramientas externas. Los ejemplos DAX usan separadores de argumentos con coma y nombres de funciones en inglés; si se habilitan separadores regionales, adapta las comas. M distingue mayúsculas de minúsculas. Los resultados son esperados, calculados sobre los datos de abajo; no se ejecutaron en Power BI. Los nombres de menús se indican en español o inglés según el contexto y pueden variar según versión, idioma, licencia o configuración. En macOS, para los pasos de Desktop se necesita un entorno Windows; el Service no sustituye todas sus funciones.

## Datos compartidos

**Modelo de ventas**

Crea estas tablas con **Inicio > Introducir datos** (Enter data), copiando cada bloque CSV a una hoja de cálculo y pegando las celdas, o guardándolo como CSV UTF-8 e importándolo. Conserva los nombres exactos. Las celdas vacías representan `null` en Power Query y `BLANK()` en el modelo. En Power Query asigna enteros a identificadores y cantidad, fecha a Fecha, Envio y MesInicio, texto a nombres y estado, número decimal fijo a Precio, Costo y Meta. No elimines registros del modelo base durante las prácticas: usa consultas de referencia separadas o un archivo de prueba.

**Clientes**

```csv
ClienteID,Nombre,Pais,Ciudad
1,Ana,Mexico,Ciudad de Mexico
2,Luis,Espana,Madrid
3,Marta,Mexico,Guadalajara
4,Diego,,
```

**Productos**

```csv
ProductoID,Producto,Categoria,Costo
1,Mouse,Tecnologia,40
2,Teclado,Tecnologia,50
3,Silla,Muebles,70
```

**Pedidos** (una fila por pedido; cada pedido contiene un único tipo de producto en este dataset simplificado).

```csv
PedidoID,ClienteID,ProductoID,Fecha,Envio,Cantidad,Precio,Estado
1,1,1,2025-01-10,2025-01-12,1,100,completed
2,2,2,2025-02-10,2025-02-12,2,100,completed
3,1,1,2026-01-05,2026-01-07,2,60,completed
4,2,2,2026-01-10,2026-01-13,1,80,completed
5,3,1,2026-01-12,,1,50,cancelled
6,1,3,2026-02-05,2026-02-06,3,100,completed
7,3,2,2026-02-10,2026-02-12,1,150,completed
8,3,3,2026-02-10,2026-02-13,1,150,completed
```

**Metas** (una fila por mes; no unir directamente con Pedidos).

```csv
MesInicio,Meta
2026-01-01,250
2026-02-01,500
```

**Sucios** (consulta auxiliar, desactiva su carga al modelo; fuerza inicialmente todas las columnas como texto). La última celda vacía representa `null`.

```csv
Id,Nombre,Importe,Pais,Codigo
1, Ana ,100,Mexico,MX-01
2,LUIS,200,Espana,ES-02
2,LUIS,200,Espana,ES-02
3,Marta,error,,MX-03
4,Diego,50,México,
```

**PresupuestoAncho** (auxiliar para pivot/unpivot):

```csv
Categoria,Enero,Febrero
Tecnologia,150,200
Muebles,100,300
```

**Accesos** (solo para prueba de RLS dinámico):

```csv
UPN,Pais
ana@example.com,Mexico
luis@example.com,Espana
```

**Preparación del modelo**

En vista Modelo crea relaciones activas `Clientes[ClienteID] (1) → Pedidos[ClienteID] (*)` y `Productos[ProductoID] (1) → Pedidos[ProductoID] (*)`, con filtro único desde dimensión a hechos. Crea la siguiente tabla DAX desde Modelado > Nueva tabla (el código se explica en el grupo de calendario):

```dax
Calendario = CALENDAR(DATE(2025,1,1), DATE(2026,12,31))
```

Marca `Calendario` como tabla de fechas usando `Date`; relaciona `Calendario[Date] (1)` con `Pedidos[Fecha] (*)` y `Metas[MesInicio] (*)` en dirección única. Crea también una relación **inactiva** con `Pedidos[Envio]` para los ejemplos correspondientes. Aunque Metas solo tiene dos filas, fija la cardinalidad 1:* con Calendario en el lado 1. Las metas se interpretan por mes, no como objetivos diarios. Crea las columnas de calendario cuando llegues al grupo correspondiente (Año, Mes, MesN, AñoMes, AñoMesN); desactiva la fecha automática si usas la dimensión común. Las tablas auxiliares quedan desconectadas.

**Medidas de referencia**

Crea cada medida por separado mediante Modelado > Nueva medida, en la tabla Pedidos; las explicaciones aparecen en sus grupos respectivos. No crees dos medidas con el mismo nombre; cada ejemplo alternativo se crea con un nombre distinto o reemplaza temporalmente la definición. Salvo indicación, evalúa sin filtros adicionales, utilizando tarjetas para escalares, tablas o matrices para resultados por dimensión. En los ejemplos que crean tablas o columnas, usa Nueva tabla o Nueva columna, no Nueva medida. Las medidas se escriben entre corchetes; las columnas con `Tabla[Columna]`. Usa `Calendario[AñoMes]` ordenado por `Calendario[AñoMesN]` para mostrar meses.

```dax
Importe = SUMX(Pedidos, Pedidos[Cantidad] * Pedidos[Precio])
Ventas = CALCULATE([Importe], Pedidos[Estado] = "completed")
Pedidos total = COUNTROWS(Pedidos)
Pedidos completados = CALCULATE([Pedidos total], Pedidos[Estado] = "completed")
Ticket = DIVIDE([Ventas], [Pedidos completados])
Objetivo = SUM(Metas[Meta])
```

Controles sin filtros: 8 pedidos, 7 completados, importe 1150, ventas completadas 1100, ticket 157.14 redondeado. México 820, España 280; Ana 520, Luis 280, Marta 300, Diego sin ventas. Tecnología 650, Muebles 450. Enero 2026: 200; febrero 2026: 600; enero 2025: 100; febrero 2025: 200. Las cifras monetarias están en una sola moneda ficticia. Las fórmulas de ventas sustituyen cualquier filtro directo de Estado por `completed`; si se requiere intersectarlo, usa `KEEPFILTERS`.

Los ejemplos de limpieza usan la consulta auxiliar original y los de servicio/infraestructura requieren los recursos explícitamente indicados; no se afirma que esos recursos existan. En cada ejemplo independiente vuelve al estado inicial si has aplicado pasos de otro ejemplo.

## Fuentes

Documentación oficial utilizada como referencia de alcance y comportamiento. Los datasets, fórmulas adaptadas y casos de negocio de estas fichas son ejemplos editoriales propios. Para características dependientes del tenant, capacidad, versión o licencia, verifica las condiciones del artículo correspondiente antes de aplicar los pasos.

- [Guía PL-300, Microsoft Power BI Data Analyst](https://learn.microsoft.com/es-mx/credentials/certifications/resources/study-guides/pl-300): objetivos vigentes desde el 20 de abril de 2026; preparación, modelado, análisis, administración y seguridad.
- [Documentación de Power BI](https://learn.microsoft.com/en-us/power-bi/): Desktop, Service, informes y documentación de implementación.
- [Documentación de Power Query](https://learn.microsoft.com/en-us/power-query/): conectores, editor, tipos, transformaciones, combinación, parámetros y perfilado.
- [Buenas prácticas de Power Query](https://learn.microsoft.com/en-us/power-query/best-practices): tipos, perfilado, filtros y organización.
- [Evaluación y query folding](https://learn.microsoft.com/power-query/power-query-folding): plegado total, parcial y procesamiento local.
- [Referencia de M](https://learn.microsoft.com/en-us/powerquery-m/): sintaxis y funciones Table, List, Text, Date, Number y tratamiento de errores.
- [Conectores de Power Query](https://learn.microsoft.com/en-us/power-query/connectors/): modos y requisitos por fuente.
- [Esquema estrella](https://learn.microsoft.com/power-bi/guidance/star-schema): granularidad, hechos, dimensiones y modelado histórico.
- [Relaciones de modelo](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand): cardinalidad, dirección, relaciones activas e inactivas.
- [Guía de relaciones muchos a muchos](https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many): tablas puente y propagación.
- [Tablas de fechas](https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables): calendario continuo y marcado de fecha.
- [Opciones de cálculo en Desktop](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options): medida, columna, tabla y cálculo visual.
- [Introducción a DAX](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quickstart-learn-dax-basics): sintaxis y contextos.
- [Referencia de sintaxis DAX](https://learn.microsoft.com/en-us/dax/dax-syntax-reference): referencias, operadores y tipos.
- [Referencia de funciones DAX](https://learn.microsoft.com/en-us/dax/dax-function-reference): agregaciones, iteradores, lógica, fechas, tablas, ranking y funciones de filtro.
- [CALCULATE](https://learn.microsoft.com/en-us/dax/calculate-function-dax/): filtros, reemplazo de contexto y transición de contexto.
- [Funciones de filtro DAX](https://learn.microsoft.com/en-us/dax/filter-functions-dax): ALL, KEEPFILTERS, REMOVEFILTERS, FILTER y funciones relacionadas.
- [Grupos de cálculo](https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups): elementos de cálculo y medidas explícitas.
- [Cálculos visuales](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-create): ámbito y edición de cálculos visuales.
- [Informes de Power BI](https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-reports-overview): visuales, navegación, marcadores y opciones de informe.
- [Documentación de visualizaciones](https://learn.microsoft.com/en-us/power-bi/visuals/): configuración y compatibilidad de gráficos.
- [Segmentadores](https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-slicers): filtros interactivos y sincronización.
- [Drillthrough](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough): navegación a detalle y filtros.
- [Field parameters](https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters): selección dinámica de campos.
- [Tutorial completo de datos a app](https://learn.microsoft.com/power-bi/create-reports/tutorial-end-to-end-power-bi): modelado, diseño y publicación.
- [Actualización de datos](https://learn.microsoft.com/power-bi/connect-data/refresh-data): modos, actualización y requisitos.
- [Actualización programada](https://learn.microsoft.com/power-bi/connect-data/refresh-scheduled-refresh): credenciales, horarios y gateway.
- [Guía de DirectQuery](https://learn.microsoft.com/en-us/power-bi/guidance/directquery-model-guidance): modelado y rendimiento.
- [Seguridad a nivel de fila](https://learn.microsoft.com/power-bi/service-admin-rls): roles, usuarios, seguridad y límites.
- [Documentación de Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/): capacidades, OneLake, Direct Lake, dataflows, implementación y gobierno.
- [Documentación de Power BI para desarrolladores](https://learn.microsoft.com/en-us/power-bi/developer/): Embedded y automatización.
- [API REST de Power BI](https://learn.microsoft.com/en-us/rest/api/power-bi/): endpoints y autorización.
- [Informes paginados](https://learn.microsoft.com/en-us/power-bi/paginated-reports/): Report Builder, datasets, parámetros y exportación.
- [DAX Studio](https://daxstudio.org/docs/): herramienta externa, consultas y Server Timings.
- [Tabular Editor](https://docs.tabulareditor.com/): herramienta externa de modelado y metadatos.
- [Licencias y características del servicio](https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type): requisitos por licencia y capacidad.
- [Actualización incremental](https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview): particiones, ventanas y tiempo real.
- [Proyectos PBIP](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview): definición de proyectos y limitaciones.
- [Seguridad OLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-object-level-security): protección de tablas y columnas y límites según rol.
