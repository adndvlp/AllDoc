> Las fichas se editan en [content/analisis-de-datos/tableau](../content/analisis-de-datos/tableau). Este archivo conserva los datos y las fuentes de la versión 1.

# Tableau

**Clave** `tableau`

**Área** Análisis de datos (ubicación propuesta en AllDoc)

**Resumen** Conecta, explora y visualiza datos mediante hojas, cálculos y dashboards interactivos.

**Alcance** Preparación para Data Analyst / Business Analyst Jr: Tableau Desktop, modelado, visualización, cálculos, análisis de negocio, publicación y fundamentos de Tableau Prep. Incluye temas complementarios de gobierno, rendimiento e integración; no es un inventario de todas las funciones ni de administración de servidores.

**Entorno** Tableau Desktop 2024.2 o posterior, interfaz en inglés (los nombres de funciones se mantienen en inglés). Tableau Public permite practicar buena parte del análisis con archivos locales; no presupone acceso a conectores empresariales, Server, Cloud o Prep. Los ejemplos de publicación requieren acceso y permisos; los de Prep requieren Tableau Prep Builder o edición de flujos habilitada. Los resultados son esperados, no ejecutados en Tableau.

## Datos compartidos

Dataset sintético de comercio, independiente de Sample Superstore y de los datos SQL de AllDoc. Copia cada bloque CSV a un archivo UTF-8 con el nombre indicado, o a una hoja homónima de un Excel (primera fila = encabezados). Los importes están en una misma moneda sin impuestos.

**ventas.csv** — una fila por línea de pedido. Un pedido puede tener varias líneas; `Pedido` no es una clave única, `Linea` sí. `Ventas` y `Costo` son importes de línea, no precios unitarios. `Fecha` y `Entrega` son fechas; `ClienteID` y `Pedido` son identificadores (dimensiones), `Unidades`, `Ventas` y `Costo` son medidas. El campo vacío de `Canal` es nulo.

```csv
Linea,Pedido,ClienteID,Fecha,Entrega,Region,Categoria,Producto,Canal,Estado,Unidades,Ventas,Costo
1,P01,C01,2025-01-05,2025-01-08,Norte,Tecnologia,Mouse,Web,Completado,2,100,60
2,P01,C01,2025-01-05,2025-01-08,Norte,Tecnologia,Teclado,Web,Completado,1,200,120
3,P02,C02,2025-01-12,2025-01-16,Sur,Hogar,Silla,Tienda,Completado,1,300,210
4,P03,C01,2025-02-03,2025-02-05,Norte,Hogar,Lampara,Web,Completado,2,200,100
5,P04,C03,2025-02-11,2025-02-14,Sur,Tecnologia,Mouse,,Cancelado,1,50,30
6,P05,C02,2025-03-02,2025-03-07,Sur,Hogar,Silla,Tienda,Completado,2,600,420
7,P06,C04,2025-03-10,2025-03-12,Norte,Tecnologia,Teclado,Web,Completado,1,200,120
8,P07,C03,2025-03-15,2025-03-18,Sur,Hogar,Lampara,Web,Completado,1,100,50
```

**clientes.csv** — una fila por cliente; C05 no tiene pedidos. `Pais` usa nombres en inglés reconocibles por el geocodificador.

```csv
ClienteID,Nombre,Pais,Alta
C01,Ana,Mexico,2024-12-01
C02,Luis,Mexico,2024-12-15
C03,Marta,Spain,2025-01-01
C04,John,United States,2025-02-01
C05,Elena,Spain,2025-02-10
```

**metas.csv** — una fila por región y mes. `Mes` es el primer día del mes.

```csv
Region,Mes,Meta
Norte,2025-01-01,250
Sur,2025-01-01,350
Norte,2025-02-01,250
Sur,2025-02-01,100
Norte,2025-03-01,200
Sur,2025-03-01,650
```

**leads.csv** — datos sin limpiar, una fila por registro recibido.

```csv
LeadID,Email,Origen,Enero,Febrero
L01,ana@example.com,Web,2,3
L02,ana@example.com,web,2,3
L03,luis@example.com, Tienda ,1,4
L04,,Web,0,2
```

**Preparación y convenciones de práctica**

- Conecta `ventas.csv` con **Connect > Text File**. Comprueba los tipos en Data Source; convierte `Linea` a dimensión para usarlo como identificador. En cada ejemplo empieza con una hoja nueva sin filtros, salvo que se indique lo contrario. Los demás archivos se conectan solo cuando se mencionan. No uses una unión física previa para los ejemplos de una sola tabla.
- Para los ejemplos de fórmulas: **Analysis > Create Calculated Field**, escribe la expresión y confirma. Si el ejemplo indica una línea, coloca `Linea` como dimensión discreta en Rows, el cálculo en Text (Marks) y consulta la línea indicada; si es un agregado sin dimensiones, colócalo directamente en Text. Si indica una vista por región, mes, producto u otra dimensión, coloca esa dimensión en Rows y el cálculo en Text, salvo instrucciones específicas. Para cálculos de tabla configura el direccionamiento indicado. Los agregados calculados se muestran como `AGG` cuando corresponde.
- En los ejemplos, `Mes venta` es el campo calculado `DATETRUNC('month', [Fecha])`, `Beneficio` es `[Ventas]-[Costo]`, y `Margen` es `SUM([Beneficio])/SUM([Ventas])` (formato Percentage). Crea estos campos cuando aparezcan por primera vez. Para datos completados filtra `Estado = Completado` salvo si la fórmula ya lo hace.
- Totales de control sin filtros: 8 líneas, 7 pedidos distintos, 4 clientes compradores, ventas 1750, costo 1110, beneficio 640, 11 unidades. Norte 700, Sur 1050. Enero 600, febrero 250, marzo 900. Completados: 7 líneas, 6 pedidos, ventas 1700. Los resultados no implican orden de filas salvo que se indique. Las hojas con relaciones o joins deben construirse en fuentes separadas para no alterar estos controles.

## Fuentes

Documentación oficial de Tableau. Los ejemplos y datasets de estas fichas son propios; las fuentes respaldan el funcionamiento de las herramientas y sus restricciones.

- [Tableau Desktop y Web Authoring](https://help.tableau.com/current/pro/desktop/en-us/default.htm): entorno, construcción de hojas y navegación general.
- [Roles, dimensiones y medidas](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles.htm) y [Data pane y campos generados](https://help.tableau.com/current/pro/desktop/en-us/datafields_understanddatawindow.htm): tipos, discreto/continuo, conteo de tabla.
- [Measure Names y Measure Values](https://help.tableau.com/current/pro/desktop/en-gb/datafields_understanddatawindow_meavalues.htm): múltiples medidas.
- [Fuentes de datos y Custom SQL](https://help.tableau.com/current/pro/desktop/en-us/howto_connect.htm) y [Extracts](https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm): conexiones y extracciones.
- [Modelo de datos](https://help.tableau.com/current/online/en-us/datasource_datamodel.htm), [relaciones](https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm) y [preguntas sobre el modelo](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel_faq.htm): granularidad, cardinalidad y multi-fact (2024.2+).
- [Joins](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm), [unions](https://help.tableau.com/current/pro/desktop/en-us/union.htm) y [data blending](https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm): combinación de datos.
- [Tipos de cálculos](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_understand.htm), [operadores](https://help.tableau.com/current/pro/desktop/en-us/functions_operators.htm) y [funciones por categoría](https://help.tableau.com/current/pro/desktop/en-us/functions_all_categories.htm): sintaxis y funciones, agregaciones, nulos y conversiones.
- [Funciones de texto](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_string.htm) y [funciones de fecha](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_date.htm): cadenas, fechas y soporte según conector.
- [Filtros](https://help.tableau.com/current/pro/desktop/en-us/filtering.htm), [filtros de contexto](https://help.tableau.com/current/pro/desktop/en-us/filtering_context.htm) y [orden de operaciones](https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm): Top N, filtros y secuencia.
- [Show Me](https://help.tableau.com/current/pro/desktop/en-us/buildauto_showme.htm) y [Analytics pane](https://help.tableau.com/current/pro/desktop/en-us/environ_workspace_analytics_pane.htm): vistas y herramientas analíticas.
- [Cálculos de tabla](https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm), [configuración avanzada](https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations_custom.htm) y [funciones de cálculo de tabla](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_tablecalculation.htm): Compute Using, acumulados, ranking y ventanas.
- [LOD](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod.htm), [LOD y filtros](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod_filters.htm) y [elegir tipo de cálculo](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_understand_which.htm): FIXED, INCLUDE, EXCLUDE.
- [Acciones](https://help.tableau.com/current/pro/desktop/en-us/actions.htm), [acciones de parámetros](https://help.tableau.com/current/pro/desktop/en-us/actions_parameters.htm), [Viz in Tooltip](https://help.tableau.com/current/pro/desktop/en-us/viz_in_tooltip.htm) y [visibilidad dinámica](https://help.tableau.com/current/pro/desktop/es-es/dynamic_zone_visibility.htm): interactividad y diferencias de versión.
- [Referencias y distribuciones](https://help.tableau.com/current/pro/desktop/en-us/reference_lines.htm), [tendencias](https://help.tableau.com/current/pro/desktop/en-us/trends.htm) y [forecast](https://help.tableau.com/current/pro/desktop/en-us/forecasting.htm): análisis estadístico.
- [Tableau Prep](https://help.tableau.com/current/prep/en-us/prep_welcome.htm), [limpieza](https://help.tableau.com/current/prep/en-us/prep_clean.htm), [flujos](https://help.tableau.com/current/prep/en-us/prep_build_flow.htm) y [agregar, unir y combinar](https://help.tableau.com/current/prep/en-us/prep_combine.htm): transformación y salidas.
- [Publicar workbook](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_howto.htm), [preparación para publicar](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_prepare.htm), [permisos](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_permissions_add.htm) y [refrescos programados](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_schedules.htm): publicación, recursos y acceso.
- [Performance Recorder](https://help.tableau.com/current/pro/desktop/en-us/perf_record_create_desktop.htm): medición de rendimiento.
- [REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm) y [Embedding API](https://help.tableau.com/current/api/embedding_api/en-us/index.html): integraciones y automatización.

- [Crear parámetros](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm) y [layouts por dispositivo](https://help.tableau.com/current/pro/desktop/en-us/dashboards_dsd_create.htm): controles y diseño adaptable.
- [Eliminar duplicados en Prep](https://help.tableau.com/current/prep/en-us/prep_remove_duplicates.htm) y [cálculos de Prep](https://help.tableau.com/current/prep/en-us/prep_calculations.htm): sintaxis de partición y orden.
- [Opciones de seguridad por fila](https://help.tableau.com/current/server/en-us/rls_options_overview.htm) y [proteger filtros de usuario](https://help.tableau.com/current/pro/desktop/en-us/publish_userfilters_create.htm): requisitos de seguridad.
- [Extensiones analíticas](https://help.tableau.com/current/pro/desktop/en-us/r_connection_manage.htm): conexión a servicios externos y funciones SCRIPT.
