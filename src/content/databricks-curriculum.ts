// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const databricksCurriculum = [
  {
    "key": "arquitectura-y-fundamentos",
    "label": "Arquitectura y fundamentos",
    "children": [
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/definicion",
        "label": "Definición",
        "description": "Databricks reúne almacenamiento, cómputo, análisis y gobernanza en una plataforma cloud. El almacenamiento conserva los datos y el cómputo ejecuta las consultas."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/data-lake-data-warehouse-y-lakehouse",
        "label": "Data Lake, Data Warehouse y Lakehouse",
        "description": "Un lake almacena archivos de diversos formatos; un warehouse organiza datos para análisis SQL. Un lakehouse combina acceso a archivos con capacidades de tablas, transacciones y análisis."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/medallion-bronze-silver-y-gold",
        "label": "Medallion: Bronze, Silver y Gold",
        "description": "Bronze conserva lo recibido, Silver aplica reglas de calidad y Gold prepara productos de datos para negocio. Son capas lógicas, no tipos especiales de tabla."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/batch-streaming-e-incremental",
        "label": "Batch, streaming e incremental",
        "description": "Batch procesa un conjunto acotado; streaming consume eventos continuamente o en microbatches. Incremental significa procesar cambios en lugar de recomputar todo."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/apache-spark-driver-y-executors",
        "label": "Apache Spark: driver y executors",
        "description": "El driver coordina el trabajo; los executors procesan particiones. Una acción puede originar jobs, stages separados por dependencias y tasks por partición."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/control-plane-y-compute-plane",
        "label": "Control plane y compute plane",
        "description": "El plano de control gestiona servicios y metadatos de plataforma; el de cómputo ejecuta cargas. La ubicación de los recursos depende del cloud y de si se usa serverless o clásico."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/almacenamiento-cloud-y-formatos",
        "label": "Almacenamiento cloud y formatos",
        "description": "S3, ADLS y GCS almacenan objetos. CSV y JSON suelen servir como intercambio; Parquet es columnar; Avro es un formato binario con esquema; Delta añade un log transaccional sobre archivos de datos."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/workspace-notebooks-y-sql-warehouse",
        "label": "Workspace, notebooks y SQL Warehouse",
        "description": "El workspace contiene herramientas de trabajo. Un notebook ejecuta celdas y un SQL Warehouse proporciona cómputo para cargas SQL; el catálogo organiza los datos."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/compute-clasico-serverless-y-runtime",
        "label": "Compute clásico, serverless y Runtime",
        "description": "El compute clásico permite elegir configuraciones de infraestructura; serverless delega más gestión a Databricks. Databricks Runtime determina bibliotecas y capacidades del entorno clásico."
      }
    ]
  },
  {
    "key": "unity-catalog-y-gobernanza",
    "label": "Unity Catalog y gobernanza",
    "children": [
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/definicion",
        "label": "Definición",
        "description": "Unity Catalog organiza y gobierna el acceso a datos y otros activos. Usa una jerarquía de metastore, catálogo, esquema y objeto."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/catalogos-esquemas-y-metadatos",
        "label": "Catálogos, esquemas y metadatos",
        "description": "Un catálogo agrupa esquemas; un esquema contiene tablas, vistas y otros objetos. Los comandos SHOW y DESCRIBE consultan su estructura."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/managed-y-external-tables",
        "label": "Managed y external tables",
        "description": "Unity Catalog gestiona el ciclo de vida de datos de una tabla managed; en una external el almacenamiento y ciclo de vida físico se administran fuera."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/volumes-archivos-no-tabulares",
        "label": "Volumes: archivos no tabulares",
        "description": "Los volumes permiten gestionar archivos mediante Unity Catalog sin registrarlos como tablas. Pueden ser managed o external."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/storage-credentials-y-external-locations",
        "label": "Storage credentials y external locations",
        "description": "Una storage credential representa una identidad autorizada en el almacenamiento cloud; una external location vincula una ruta con esa credencial."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/grant-revoke-y-ownership",
        "label": "GRANT, REVOKE y ownership",
        "description": "Los privilegios controlan operaciones sobre objetos. El propietario puede administrar el objeto y delegar acceso según las reglas de Unity Catalog."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/users-groups-y-service-principals",
        "label": "Users, groups y service principals",
        "description": "Los usuarios representan personas, los grupos reúnen identidades y los service principals permiten ejecutar automatizaciones sin depender de un usuario personal."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/row-filters-y-column-masks",
        "label": "Row filters y column masks",
        "description": "Un row filter limita las filas visibles y un column mask transforma los valores visibles para el usuario. Son controles aplicados al consultar."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/lineage-tags-e-information-schema",
        "label": "Lineage, tags e information schema",
        "description": "El lineage registra dependencias observadas entre activos; los tags clasifican objetos y el information schema expone metadatos consultables."
      },
      {
        "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/delta-sharing-opensharing-marketplace-y-clean-rooms",
        "label": "Delta Sharing / OpenSharing, Marketplace y Clean Rooms",
        "description": "El intercambio de datos permite compartir activos gobernados con destinatarios; Marketplace facilita descubrir productos y Clean Rooms permite colaboración restringida entre partes."
      }
    ]
  },
  {
    "key": "notebooks-y-desarrollo",
    "label": "Notebooks y desarrollo",
    "children": [
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/definicion",
        "label": "Definición",
        "description": "Un notebook combina celdas de código, documentación y resultados; permite explorar datos y desarrollar transformaciones."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/magic-commands",
        "label": "Magic commands",
        "description": "Los comandos de celda como %sql, %python y %md seleccionan lenguaje; %pip instala dependencias y %sh ejecuta comandos de shell donde esté permitido."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/widgets-y-parametros",
        "label": "Widgets y parámetros",
        "description": "Los widgets permiten introducir valores para reutilizar un notebook sin editar su lógica. Los parameter markers enlazan valores a consultas SQL."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/utilidades-dbutils-y-displayhtml",
        "label": "Utilidades dbutils y displayHTML",
        "description": "dbutils permite acceder a utilidades del entorno como archivos y secretos. display y displayHTML muestran resultados en el notebook."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/workspace-files-volumes-y-dbfs",
        "label": "Workspace files, Volumes y DBFS",
        "description": "Workspace files sirven para código y archivos pequeños; Volumes para datos gobernados. DBFS root y mounts son mecanismos heredados que no deben adoptarse para nuevos proyectos."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/dependencias-y-paquetes",
        "label": "Dependencias y paquetes",
        "description": "Las bibliotecas agregan funciones al entorno. Declara sus versiones en el proyecto para reproducir ejecuciones."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/secrets-y-secret-scopes",
        "label": "Secrets y secret scopes",
        "description": "Un secret scope agrupa secretos accesibles con permisos. Los notebooks recuperan valores en ejecución sin escribirlos en el código fuente."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/git-folders-run-y-ejecucion-de-notebooks",
        "label": "Git folders, %run y ejecución de notebooks",
        "description": "Git folders versiona código. %run incorpora otro notebook en la sesión; dbutils.notebook.run ejecuta un notebook como tarea separada y devuelve un string."
      },
      {
        "id": "analisis-de-datos/databricks/notebooks-y-desarrollo/databricks-connect-sdk-cli-y-rest",
        "label": "Databricks Connect, SDK, CLI y REST",
        "description": "Connect permite ejecutar operaciones Spark desde un entorno cliente conectado a compute compatible. SDK, CLI y REST permiten gestionar recursos de la plataforma."
      }
    ]
  },
  {
    "key": "databricks-sql",
    "label": "Databricks SQL",
    "children": [
      {
        "id": "analisis-de-datos/databricks/databricks-sql/definicion",
        "label": "Definición",
        "description": "Databricks SQL usa el dialecto SQL de Spark con extensiones de Databricks y Delta. Permite consultar tablas del lakehouse desde un SQL Warehouse o compute compatible."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/select-from-as-y-distinct",
        "label": "SELECT, FROM, AS y DISTINCT",
        "description": "SELECT elige expresiones, FROM el origen, AS da un nombre y DISTINCT elimina filas repetidas en la proyección."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/where-in-between-like-y-exists",
        "label": "WHERE, IN, BETWEEN, LIKE y EXISTS",
        "description": "WHERE descarta filas cuya condición no es verdadera. IN compara con opciones, BETWEEN incluye extremos, LIKE usa patrones y EXISTS comprueba si una subconsulta devuelve filas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/order-by-y-limit",
        "label": "ORDER BY y LIMIT",
        "description": "ORDER BY establece el orden global del resultado; LIMIT restringe su cantidad de filas. Agrega un desempate para una selección reproducible."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/null-coalesce-nullif-y-case",
        "label": "NULL, COALESCE, NULLIF y CASE",
        "description": "NULL representa un valor ausente o desconocido. COALESCE elige el primer valor no nulo, NULLIF devuelve NULL ante igualdad y CASE clasifica por condiciones."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/cast-y-try-cast",
        "label": "CAST y TRY_CAST",
        "description": "CAST convierte tipos; TRY_CAST devuelve NULL para conversiones inválidas admitidas en lugar de fallar."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/funciones-de-texto-y-matematicas",
        "label": "Funciones de texto y matemáticas",
        "description": "Las funciones escalares transforman cada valor sin agrupar filas. Entre ellas UPPER, LOWER, TRIM, SUBSTRING, CONCAT, REPLACE, ROUND, ABS y LENGTH."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/fechas-y-timestamps",
        "label": "Fechas y timestamps",
        "description": "DATE representa un día y TIMESTAMP un instante según semántica de tipo y sesión. date_trunc agrupa periodos; datediff calcula días entre fechas; add_months desplaza meses."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/agregaciones-y-count-distinct",
        "label": "Agregaciones y COUNT DISTINCT",
        "description": "COUNT(*) cuenta filas; COUNT(columna) excluye NULL; COUNT(DISTINCT columna) cuenta valores diferentes no nulos. SUM, AVG, MIN y MAX calculan métricas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/group-by-having-y-agregaciones-condicionales",
        "label": "GROUP BY, HAVING y agregaciones condicionales",
        "description": "GROUP BY define grupos; HAVING filtra grupos después de agregarlos. count_if o SUM(CASE...) calculan métricas bajo condiciones."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/rollup-cube-y-grouping-sets",
        "label": "ROLLUP, CUBE y GROUPING SETS",
        "description": "ROLLUP produce subtotales jerárquicos; CUBE genera combinaciones de dimensiones; GROUPING SETS elige explícitamente los niveles a agregar."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/join-inner-outer-cross-y-self",
        "label": "JOIN: inner, outer, cross y self",
        "description": "INNER conserva coincidencias; LEFT, RIGHT y FULL conservan filas sin match de los lados indicados. CROSS combina todas las filas; self join relaciona una tabla consigo misma."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/left-semi-join-y-left-anti-join",
        "label": "LEFT SEMI JOIN y LEFT ANTI JOIN",
        "description": "SEMI devuelve las filas izquierdas que tienen coincidencia; ANTI devuelve las que no tienen coincidencia. No añade columnas derechas ni multiplica una fila por varios matches."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/subconsultas-escalares-in-exists-y-correlacionadas",
        "label": "Subconsultas: escalares, IN, EXISTS y correlacionadas",
        "description": "Una subconsulta se usa dentro de otra. La escalar devuelve un valor; EXISTS comprueba filas; una correlacionada referencia columnas de la consulta exterior."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/ctes-simples-multiples-y-recursivos",
        "label": "CTEs simples, múltiples y recursivos",
        "description": "WITH define resultados con nombre durante una sentencia. Puedes encadenar CTEs; la variante recursiva usa un caso base y un paso recursivo."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/cte-recursivo",
        "label": "CTE recursivo",
        "description": "Un CTE recursivo repite un paso hasta cumplir una condición de terminación. Sirve para jerarquías o secuencias acotadas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/union-intersect-y-except",
        "label": "UNION, INTERSECT y EXCEPT",
        "description": "UNION combina y deduplica; UNION ALL conserva repeticiones; INTERSECT conserva valores comunes; EXCEPT resta conjuntos. Las columnas deben ser compatibles."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/funciones-de-ventana-over-y-partition-by",
        "label": "Funciones de ventana: OVER y PARTITION BY",
        "description": "Las ventanas calculan valores sobre filas relacionadas sin reducir la cantidad de filas. PARTITION BY reinicia el cálculo por grupo."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/rank-dense-rank-y-row-number",
        "label": "RANK, DENSE_RANK y ROW_NUMBER",
        "description": "RANK comparte puestos y deja saltos; DENSE_RANK comparte puestos sin saltos; ROW_NUMBER asigna un número distinto por fila."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/lag-lead-y-marcos-de-ventana",
        "label": "LAG, LEAD y marcos de ventana",
        "description": "LAG y LEAD consultan filas anteriores o siguientes; ROWS/RANGE define el marco para funciones que lo admiten, como SUM o AVG."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/qualify",
        "label": "QUALIFY",
        "description": "QUALIFY filtra después de calcular funciones de ventana. Permite obtener una fila por grupo sin una subconsulta adicional."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/array-map-struct-y-variant",
        "label": "ARRAY, MAP, STRUCT y VARIANT",
        "description": "ARRAY contiene una lista, MAP pares clave-valor y STRUCT campos con nombre. VARIANT admite valores semiestructurados de estructura variable, incluido JSON."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/explode-posexplode-e-inline",
        "label": "EXPLODE, POSEXPLODE e INLINE",
        "description": "EXPLODE convierte elementos de una colección en filas; POSEXPLODE añade posición; INLINE expande un array de structs en columnas y filas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/create-table-ctas-alter-y-drop",
        "label": "CREATE TABLE, CTAS, ALTER y DROP",
        "description": "DDL crea o modifica estructuras. CTAS crea una tabla a partir de una consulta; ALTER modifica sus columnas; DROP elimina el objeto."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/insert-update-y-delete",
        "label": "INSERT, UPDATE y DELETE",
        "description": "DML modifica filas. INSERT agrega, UPDATE cambia valores y DELETE elimina las filas que cumplen la condición. Delta admite estas operaciones transaccionales."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/views-temporary-views-y-materialized-views",
        "label": "Views, temporary views y materialized views",
        "description": "Una vista guarda una consulta; una temporary view dura lo que su sesión permite. Una materialized view mantiene resultados físicos mediante refresh gestionado."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/percentiles-cohortes-retencion-y-funnels",
        "label": "Percentiles, cohortes, retención y funnels",
        "description": "Las métricas analíticas describen distribución y comportamiento. Un percentil localiza un punto de la distribución; una cohorte reúne entidades por evento inicial y un funnel mide pasos ordenados."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/count-distinct-y-duplicados",
        "label": "COUNT DISTINCT y duplicados",
        "description": "DISTINCT elimina combinaciones repetidas y COUNT(DISTINCT) cuenta valores únicos no nulos. Para identificar claves duplicadas, agrupa y filtra por cantidad."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/join-de-varias-tablas-y-granularidad",
        "label": "JOIN de varias tablas y granularidad",
        "description": "Al unir varias tablas, cada coincidencia puede multiplicar filas. Calcula métricas de línea con las líneas de pedido, no sumando el total del pedido repetido."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/restricciones-y-claves",
        "label": "Restricciones y claves",
        "description": "Delta aplica restricciones compatibles como NOT NULL y CHECK. Las claves primarias y foráneas informativas de Unity Catalog describen relaciones pero no garantizan su cumplimiento."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-sql/orden-logico-de-ejecucion",
        "label": "Orden lógico de ejecución",
        "description": "SQL describe el resultado y su orden lógico resuelve FROM/JOIN, WHERE, GROUP BY/HAVING, expresiones y ventanas, QUALIFY, DISTINCT, ORDER BY y LIMIT. El optimizador puede elegir otro plan físico equivalente."
      }
    ]
  },
  {
    "key": "delta-lake",
    "label": "Delta Lake",
    "children": [
      {
        "id": "analisis-de-datos/databricks/delta-lake/definicion",
        "label": "Definición",
        "description": "Delta Lake registra cambios de una tabla en un log transaccional y usa archivos de datos columnares. Permite lecturas consistentes y operaciones como MERGE y Time Travel."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/acid-y-concurrencia-optimista",
        "label": "ACID y concurrencia optimista",
        "description": "Delta valida las transacciones antes de confirmar una nueva versión. Los conflictos concurrentes pueden hacer fallar una operación en lugar de mezclar cambios incompatibles."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/time-travel-history-y-restore",
        "label": "Time Travel, HISTORY y RESTORE",
        "description": "El historial identifica versiones; Time Travel consulta un snapshot anterior; RESTORE crea una nueva versión con el estado de una anterior."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/merge-into",
        "label": "MERGE INTO",
        "description": "MERGE combina filas de origen y destino mediante una clave. WHEN MATCHED modifica coincidencias y WHEN NOT MATCHED inserta nuevas filas."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/schema-enforcement-y-evolution",
        "label": "Schema enforcement y evolution",
        "description": "Enforcement rechaza escrituras que no cumplen el esquema. Evolution permite cambios compatibles explícitos, como añadir una columna nueva en una escritura autorizada."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/change-data-feed",
        "label": "Change Data Feed",
        "description": "CDF permite leer cambios de filas entre versiones, con metadatos de tipo de cambio y commit. Sirve para propagar cambios incrementales."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/optimize-y-vacuum",
        "label": "OPTIMIZE y VACUUM",
        "description": "OPTIMIZE reorganiza archivos para eficiencia; VACUUM elimina archivos que ya no se necesitan según la retención."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/partitioning-liquid-clustering-y-z-order",
        "label": "Partitioning, liquid clustering y Z-ORDER",
        "description": "El particionado físico separa archivos por claves; liquid clustering reorganiza datos según claves flexibles; Z-ORDER aproxima valores de columnas en tablas Delta sin liquid clustering."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/shallow-clone-y-deep-clone",
        "label": "Shallow clone y deep clone",
        "description": "Un shallow clone referencia archivos existentes; un deep clone copia los datos además de metadatos. Su soporte y comportamiento con Unity Catalog dependen del tipo de tabla."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/deletion-vectors-column-mapping-y-propiedades",
        "label": "Deletion vectors, column mapping y propiedades",
        "description": "Deletion vectors representan eliminaciones o actualizaciones sin reescribir inmediatamente todos los archivos afectados. Column mapping desacopla nombres lógicos y físicos; table properties configuran características."
      },
      {
        "id": "analisis-de-datos/databricks/delta-lake/transacciones-y-constraints-de-delta",
        "label": "Transacciones y constraints de Delta",
        "description": "Las operaciones DML sobre Delta generan commits; una restricción CHECK o NOT NULL inválida impide confirmar una escritura. Las capacidades de transacción de varias tablas dependen del entorno y requisitos."
      }
    ]
  },
  {
    "key": "pyspark",
    "label": "PySpark",
    "children": [
      {
        "id": "analisis-de-datos/databricks/pyspark/definicion",
        "label": "Definición",
        "description": "PySpark es la API Python de Apache Spark. Un DataFrame representa un conjunto distribuido con columnas y un esquema; SparkSession inicia el acceso al motor."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/rdd-transformations-y-actions",
        "label": "RDD, transformations y actions",
        "description": "Un RDD es una abstracción distribuida de bajo nivel; los DataFrames permiten optimización basada en expresiones. Las transformaciones construyen un plan perezoso y las acciones lo ejecutan."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/structtype-structfield-y-tipos",
        "label": "StructType, StructField y tipos",
        "description": "Un esquema explícito declara tipos y nulabilidad de las columnas y evita depender de inferencia de datos."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/lectura-y-escritura",
        "label": "Lectura y escritura",
        "description": "spark.read carga datos con opciones de formato y esquema. write persiste DataFrames con modos como append y overwrite; saveAsTable registra una tabla."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/select-selectexpr-y-alias",
        "label": "select, selectExpr y alias",
        "description": "select proyecta columnas y expresiones de Spark; selectExpr usa expresiones SQL como texto. alias cambia un nombre sin cambiar el valor."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/filter-where-isin-y-between",
        "label": "filter, where, isin y between",
        "description": "filter y where mantienen filas que cumplen expresiones booleanas. isin comprueba pertenencia y between comprueba un intervalo inclusivo."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/withcolumn-rename-y-drop",
        "label": "withColumn, rename y drop",
        "description": "withColumn crea o reemplaza una columna; withColumnRenamed cambia su nombre; drop la elimina del DataFrame resultante."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/groupby-y-agg",
        "label": "groupBy y agg",
        "description": "groupBy define grupos y agg aplica expresiones de agregación. Las funciones se importan desde pyspark.sql.functions."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/join-union-y-unionbyname",
        "label": "join, union y unionByName",
        "description": "join une filas por condición; union combina por posición y conserva duplicados; unionByName alinea por nombre de columna."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/nulos-y-deduplicacion",
        "label": "Nulos y deduplicación",
        "description": "dropna elimina filas con nulos según condiciones; fillna reemplaza valores; replace cambia valores y dropDuplicates quita repeticiones de columnas indicadas."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/when-otherwise-y-cast",
        "label": "when, otherwise y cast",
        "description": "when construye condiciones; otherwise define el valor alternativo. cast convierte el tipo de una columna."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/window-partitionby-y-orderby",
        "label": "Window, partitionBy y orderBy",
        "description": "Window define cómo se agrupan y ordenan las filas que usan funciones de ventana. Permite ranking, lag y agregados sin perder detalle."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/arrays-structs-maps-y-explode",
        "label": "Arrays, structs, maps y explode",
        "description": "PySpark permite acceder a campos anidados y expandir colecciones. explode crea una fila por elemento."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/udf-y-pandas-udf",
        "label": "UDF y pandas UDF",
        "description": "Una UDF aplica lógica propia; una pandas UDF procesa lotes vectorizados mediante Arrow. Las funciones nativas suelen optimizarse mejor."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/repartition-y-coalesce",
        "label": "repartition y coalesce",
        "description": "repartition redistribuye filas entre particiones, normalmente con shuffle; coalesce reduce particiones evitando un shuffle completo cuando es posible."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/spark-sql-pandas-y-arrow",
        "label": "Spark SQL, pandas y Arrow",
        "description": "createOrReplaceTempView expone un DataFrame a SQL de sesión. toPandas recoge los datos en el cliente/driver y Arrow puede optimizar la transferencia."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/funciones-de-fecha-y-texto",
        "label": "Funciones de fecha y texto",
        "description": "Las expresiones PySpark permiten convertir fechas, extraer componentes y limpiar cadenas de forma distribuida."
      },
      {
        "id": "analisis-de-datos/databricks/pyspark/pandas-udf-vectorizada",
        "label": "Pandas UDF vectorizada",
        "description": "Una pandas UDF recibe Series de pandas y devuelve lotes con tipo declarado. Puede reducir la sobrecarga frente a una UDF fila por fila, aunque las funciones nativas siguen siendo preferibles."
      }
    ]
  },
  {
    "key": "ingesta-de-datos",
    "label": "Ingesta de datos",
    "children": [
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/definicion",
        "label": "Definición",
        "description": "La ingesta incorpora datos de sistemas externos al lakehouse, en batch o de manera incremental. Conserva metadatos de origen para rastrear errores."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/carga-de-archivos-y-tablas-externas",
        "label": "Carga de archivos y tablas externas",
        "description": "Los archivos se pueden cargar en un volumen y leer mediante SQL o Spark. Una tabla externa registra datos en una ubicación autorizada."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/copy-into",
        "label": "COPY INTO",
        "description": "COPY INTO carga archivos a una tabla Delta y evita volver a cargar archivos ya procesados por defecto. Es apropiado para ingestas de archivos relativamente sencillas."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/auto-loader-y-cloudfiles",
        "label": "Auto Loader y cloudFiles",
        "description": "Auto Loader detecta archivos nuevos en almacenamiento de objetos con la fuente cloudFiles. Usa un esquema conocido o una ubicación para inferir y evolucionar el esquema."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/schema-evolution-y-rescued-data",
        "label": "Schema evolution y rescued data",
        "description": "Auto Loader puede detectar columnas nuevas y conservar datos que no encajan en el esquema en una columna de rescate, según opciones y formato."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/lakeflow-connect-y-conectores-jdbc",
        "label": "Lakeflow Connect y conectores JDBC",
        "description": "Lakeflow Connect proporciona conectores administrados de fuentes compatibles. JDBC permite extraer datos mediante un driver y una conexión configurados."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/kafka-y-event-hubs",
        "label": "Kafka y Event Hubs",
        "description": "Kafka es una fuente de eventos particionada; Event Hubs puede exponer un endpoint compatible con Kafka. Spark lee mensajes y conserva offsets en checkpoints."
      },
      {
        "id": "analisis-de-datos/databricks/ingesta-de-datos/cdc-e-idempotencia",
        "label": "CDC e idempotencia",
        "description": "Change Data Capture identifica inserciones, actualizaciones y eliminaciones en origen. La idempotencia evita efectos duplicados al reprocesar la misma entrada."
      }
    ]
  },
  {
    "key": "etl-y-elt",
    "label": "ETL y ELT",
    "children": [
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/definicion",
        "label": "Definición",
        "description": "ETL transforma antes de cargar el destino final; ELT carga primero y transforma dentro de la plataforma. Databricks admite ambos patrones."
      },
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/extraccion-de-apis-y-bases-de-datos",
        "label": "Extracción de APIs y bases de datos",
        "description": "La extracción recoge datos externos mediante APIs, archivos o conectores. Pagina las respuestas, maneja límites y conserva marcas de origen."
      },
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/limpieza-validacion-y-enriquecimiento",
        "label": "Limpieza, validación y enriquecimiento",
        "description": "Silver corrige tipos, valida reglas y relaciona datos con dimensiones. El enriquecimiento añade atributos de otras fuentes sin perder la granularidad prevista."
      },
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/append-overwrite-y-merge",
        "label": "Append, overwrite y merge",
        "description": "Append añade filas, overwrite reemplaza datos y merge aplica cambios por clave. Elige según el contrato del destino."
      },
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/fact-tables-dimensions-y-star-schema",
        "label": "Fact tables, dimensions y star schema",
        "description": "Una fact table registra eventos o métricas con una granularidad definida; dimensiones describen entidades. Un esquema estrella conecta hechos con dimensiones; uno snowflake normaliza dimensiones relacionadas."
      },
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/scd-type-1-y-type-2",
        "label": "SCD Type 1 y Type 2",
        "description": "SCD1 reemplaza atributos sin historial; SCD2 conserva versiones con vigencias para reconstruir el pasado."
      },
      {
        "id": "analisis-de-datos/databricks/etl-y-elt/watermark-de-ingesta-backfill-y-reprocesamiento",
        "label": "Watermark de ingesta, backfill y reprocesamiento",
        "description": "Una marca de ingesta guarda el último avance confirmado. Un backfill recalcula periodos históricos de forma controlada."
      }
    ]
  },
  {
    "key": "structured-streaming",
    "label": "Structured Streaming",
    "children": [
      {
        "id": "analisis-de-datos/databricks/structured-streaming/definicion",
        "label": "Definición",
        "description": "Structured Streaming ejecuta consultas incrementales sobre fuentes no acotadas usando DataFrames. Por defecto suele procesar microbatches y mantener progreso recuperable."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/readstream-y-writestream",
        "label": "readStream y writeStream",
        "description": "readStream define la fuente y writeStream configura destino, modo y trigger. start o toTable inicia la consulta."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/output-modes-y-triggers",
        "label": "Output modes y triggers",
        "description": "Append emite nuevas filas finales, update emite resultados modificados y complete emite todo el resultado agregado. Los triggers controlan cuándo se procesa."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/event-time-processing-time-y-ventanas",
        "label": "Event time, processing time y ventanas",
        "description": "Event time es el instante del evento; processing time es cuando se procesa. Las ventanas tumbling no se solapan, sliding pueden solaparse y session agrupa por pausas de actividad."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/watermarks-y-estado",
        "label": "Watermarks y estado",
        "description": "Un watermark permite limitar el estado asociado a eventos tardíos en operaciones compatibles. Las consultas stateful conservan información entre microbatches; las stateless no necesitan ese estado."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/checkpoints-y-recuperacion",
        "label": "Checkpoints y recuperación",
        "description": "Un checkpoint conserva offsets, progreso y estado necesarios para reiniciar una consulta compatible. No se comparte entre consultas distintas."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/foreachbatch-joins-y-deduplicacion",
        "label": "foreachBatch, joins y deduplicación",
        "description": "foreachBatch aplica lógica a cada microbatch; los joins de streaming y la deduplicación requieren gestionar estado y tiempo según el tipo de unión."
      },
      {
        "id": "analisis-de-datos/databricks/structured-streaming/monitoreo-de-streaming",
        "label": "Monitoreo de streaming",
        "description": "El progreso de una consulta expone filas recibidas, velocidades y tiempos; los jobs/pipelines muestran fallos y métricas de backlog cuando están disponibles."
      }
    ]
  },
  {
    "key": "lakeflow-spark-declarative-pipelines",
    "label": "Lakeflow Spark Declarative Pipelines",
    "children": [
      {
        "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/definicion",
        "label": "Definición",
        "description": "Lakeflow Spark Declarative Pipelines (antes Delta Live Tables) define datasets y flujos en SQL o Python. El servicio construye las dependencias y ejecuta las actualizaciones."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/streaming-tables-y-materialized-views",
        "label": "Streaming tables y materialized views",
        "description": "Una streaming table procesa entradas incrementales; una materialized view representa el resultado persistido de una consulta con refresh administrado."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/api-python-pyspark-pipelines-y-dag",
        "label": "API Python pyspark.pipelines y DAG",
        "description": "El módulo pyspark.pipelines (dp) permite declarar datasets mediante decoradores; las lecturas generan relaciones que forman un DAG de dependencias."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/expectations-warn-drop-y-fail",
        "label": "Expectations: warn, drop y fail",
        "description": "Las expectations verifican condiciones de calidad. Pueden registrar incumplimientos, descartar filas inválidas o detener la actualización según la política."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/auto-cdc-y-snapshots",
        "label": "AUTO CDC y snapshots",
        "description": "AUTO CDC aplica cambios ordenados por clave y secuencia; puede mantener SCD1 o SCD2. AUTO CDC FROM SNAPSHOT compara snapshots en la API compatible."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/actualizacion-incremental-full-refresh-y-event-log",
        "label": "Actualización incremental, full refresh y event log",
        "description": "El pipeline puede actualizar de forma incremental o recomputar según definición y configuración. El event log recoge información de progreso, expectativas y errores."
      }
    ]
  },
  {
    "key": "lakeflow-jobs",
    "label": "Lakeflow Jobs",
    "children": [
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/definicion",
        "label": "Definición",
        "description": "Lakeflow Jobs (antes Workflows) orquesta tareas y sus dependencias. Una ejecución puede contener notebooks, SQL, pipelines y otros tipos de tarea."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/dependencias-y-ejecucion-paralela",
        "label": "Dependencias y ejecución paralela",
        "description": "Una tarea puede depender de otras. Las tareas independientes pueden ejecutarse en paralelo si existen recursos."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/schedules-y-triggers",
        "label": "Schedules y triggers",
        "description": "Un schedule ejecuta un job en horarios; otros triggers pueden reaccionar a eventos admitidos, como llegada de archivos."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/job-parameters-y-task-values",
        "label": "Job parameters y task values",
        "description": "Los parámetros configuran ejecuciones; los task values transmiten valores pequeños entre tareas. Las referencias dinámicas recuperan estos valores en la configuración."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/retries-timeouts-y-repair-runs",
        "label": "Retries, timeouts y repair runs",
        "description": "Retries reintenta fallos; timeout limita duración; repair run permite reparar ejecuciones elegibles sin repetir necesariamente las tareas exitosas."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/condiciones-for-each-y-compute-de-jobs",
        "label": "Condiciones, For each y compute de jobs",
        "description": "Las tareas If/else y For each expresan control de flujo; job compute o serverless ejecutan las tareas según su compatibilidad."
      },
      {
        "id": "analisis-de-datos/databricks/lakeflow-jobs/run-history-logs-notificaciones-e-integracion",
        "label": "Run history, logs, notificaciones e integración",
        "description": "El historial muestra tiempos, resultados y errores; las notificaciones alertan a responsables. Jobs puede iniciarse desde API o un orquestador externo."
      }
    ]
  },
  {
    "key": "rendimiento-y-optimizacion",
    "label": "Rendimiento y optimización",
    "children": [
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/definicion",
        "label": "Definición",
        "description": "Optimizar consiste en reducir trabajo, lectura de datos y costos sin cambiar la semántica del resultado. Mide un escenario representativo antes y después."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/catalyst-aqe-y-photon",
        "label": "Catalyst, AQE y Photon",
        "description": "Catalyst optimiza planes Spark SQL; Adaptive Query Execution ajusta decisiones usando estadísticas de ejecución. Photon es un motor nativo que acelera operaciones compatibles."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/partitions-shuffle-y-data-skew",
        "label": "Partitions, shuffle y data skew",
        "description": "Una partición es una unidad de datos procesada por tareas. Shuffle redistribuye datos y skew aparece cuando pocas claves concentran demasiadas filas."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/broadcast-sort-merge-y-shuffle-hash-joins",
        "label": "Broadcast, sort-merge y shuffle hash joins",
        "description": "Broadcast replica un lado pequeño a los executors; sort-merge ordena y combina claves; shuffle hash construye tablas hash por partición. El optimizador elige según estadísticas y condiciones."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/cache-persist-y-spilling",
        "label": "Cache, persist y spilling",
        "description": "Cache y persist pueden reutilizar resultados; spilling escribe datos temporales cuando la memoria no alcanza. Cache no es persistencia de negocio."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/small-files-data-skipping-y-predictive-optimization",
        "label": "Small files, data skipping y predictive optimization",
        "description": "Muchos archivos pequeños elevan overhead. Data skipping evita archivos mediante estadísticas; predictive optimization automatiza mantenimiento en tablas managed elegibles."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/autoscaling-sizing-y-auto-termination",
        "label": "Autoscaling, sizing y auto-termination",
        "description": "Autoscaling ajusta recursos; sizing elige capacidad según carga; auto-termination detiene compute clásico inactivo cuando se configura."
      },
      {
        "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/query-profile-spark-ui-y-metricas",
        "label": "Query Profile, Spark UI y métricas",
        "description": "Query Profile muestra operadores y tiempos SQL; Spark UI ofrece stages, tasks, shuffle y otros indicadores donde esté disponible."
      }
    ]
  },
  {
    "key": "databricks-ai-bi",
    "label": "Databricks AI/BI",
    "children": [
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/definicion",
        "label": "Definición",
        "description": "AI/BI reúne consultas, dashboards y experiencias de análisis asistido. Databricks SQL ejecuta las consultas sobre datos gobernados."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/sql-warehouses-y-sql-editor",
        "label": "SQL Warehouses y SQL Editor",
        "description": "Un warehouse ejecuta SQL con recursos dedicados a análisis. SQL Editor permite escribir, guardar y visualizar consultas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/dashboards-datasets-y-filtros",
        "label": "Dashboards, datasets y filtros",
        "description": "Un dashboard contiene datasets, visualizaciones y filtros que cambian las filas o métricas mostradas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/metric-views-y-kpis",
        "label": "Metric views y KPIs",
        "description": "Las metric views definen dimensiones y medidas reutilizables de manera gobernada. Un KPI mide un objetivo de negocio con reglas explícitas."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/sql-alerts",
        "label": "SQL Alerts",
        "description": "Una alerta ejecuta una evaluación programada y notifica si cumple una condición."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/genie-y-validacion-de-preguntas",
        "label": "Genie y validación de preguntas",
        "description": "Genie permite consultar datos mediante lenguaje natural usando activos e instrucciones del espacio. Las respuestas deben validarse contra las definiciones de negocio y SQL."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/publicacion-programacion-y-permisos",
        "label": "Publicación, programación y permisos",
        "description": "Los dashboards pueden compartirse, publicarse y actualizarse según permisos y configuración. La identidad de ejecución determina el acceso a los datos."
      },
      {
        "id": "analisis-de-datos/databricks/databricks-ai-bi/power-bi-tableau-excel-y-conectividad",
        "label": "Power BI, Tableau, Excel y conectividad",
        "description": "Herramientas BI y clientes SQL se conectan mediante conectores nativos, JDBC, ODBC o Databricks SQL Connector for Python."
      }
    ]
  },
  {
    "key": "administracion-de-databricks",
    "label": "Administración de Databricks",
    "children": [
      {
        "id": "analisis-de-datos/databricks/administracion-de-databricks/definicion",
        "label": "Definición",
        "description": "La administración configura cuentas, workspaces, identidades y recursos. Los permisos de cuenta y workspace tienen alcances distintos."
      },
      {
        "id": "analisis-de-datos/databricks/administracion-de-databricks/workspace-y-entornos",
        "label": "Workspace y entornos",
        "description": "Un workspace organiza colaboración y recursos de trabajo. Separar desarrollo, pruebas y producción ayuda a aislar cambios y permisos."
      },
      {
        "id": "analisis-de-datos/databricks/administracion-de-databricks/identity-federation-scim-y-sso",
        "label": "Identity federation, SCIM y SSO",
        "description": "Identity federation centraliza identidades de cuenta; SCIM automatiza aprovisionamiento; SSO delega el inicio de sesión al proveedor de identidad."
      },
      {
        "id": "analisis-de-datos/databricks/administracion-de-databricks/compute-policies-instance-pools-y-access-modes",
        "label": "Compute policies, instance pools y access modes",
        "description": "Las policies limitan configuraciones; los pools reutilizan instancias en compute clásico compatible. Access modes determinan aislamiento y capacidades de acceso."
      },
      {
        "id": "analisis-de-datos/databricks/administracion-de-databricks/cuotas-limites-y-runtime",
        "label": "Cuotas, límites y Runtime",
        "description": "Los recursos tienen límites de cuenta, workspace, API o cloud. Una versión LTS facilita estabilidad, aunque las funciones recientes pueden exigir otra versión."
      },
      {
        "id": "analisis-de-datos/databricks/administracion-de-databricks/migracion-de-hive-metastore-a-unity-catalog",
        "label": "Migración de Hive Metastore a Unity Catalog",
        "description": "Migrar implica registrar o copiar tablas, ajustar rutas y permisos, y actualizar dependencias. No es solo cambiar el nombre de una tabla."
      }
    ]
  },
  {
    "key": "seguridad-y-cumplimiento",
    "label": "Seguridad y cumplimiento",
    "children": [
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/definicion",
        "label": "Definición",
        "description": "La seguridad protege identidad, datos, red y ejecución. Aplica mínimo privilegio y controles acordes al modelo de responsabilidad compartida."
      },
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/oauth-pat-y-service-principals",
        "label": "OAuth, PAT y service principals",
        "description": "OAuth permite obtener tokens de acceso; PAT es un token personal cuando está habilitado. Las identidades de servicio soportan automatización con métodos autorizados."
      },
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/rbac-abac-y-governed-tags",
        "label": "RBAC, ABAC y governed tags",
        "description": "RBAC concede permisos a identidades o roles; ABAC aplica políticas según atributos, como etiquetas gobernadas."
      },
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/vpc-vnet-privatelink-y-firewalls",
        "label": "VPC, VNet, PrivateLink y firewalls",
        "description": "Los controles de red restringen conexiones entre clientes, compute, almacenamiento y servicios. AWS usa VPC y PrivateLink; Azure usa VNet y Private Link; GCP ofrece mecanismos propios."
      },
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/cifrado-y-customer-managed-keys",
        "label": "Cifrado y customer-managed keys",
        "description": "El cifrado en tránsito protege conexiones; el cifrado en reposo protege datos almacenados. CMK permite usar claves administradas por el cliente en recursos compatibles."
      },
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/pii-clasificacion-privacidad-y-auditoria",
        "label": "PII, clasificación, privacidad y auditoría",
        "description": "PII identifica datos personales; clasificación, minimización, masking y auditoría ayudan a protegerlos. Las obligaciones de retención y eliminación dependen de política y normativa."
      },
      {
        "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/disaster-recovery-rpo-y-rto",
        "label": "Disaster Recovery, RPO y RTO",
        "description": "RPO define pérdida de datos tolerable; RTO define tiempo objetivo de restauración. La recuperación incluye datos, metadatos, código, permisos y compute."
      }
    ]
  },
  {
    "key": "lakehouse-federation",
    "label": "Lakehouse Federation",
    "children": [
      {
        "id": "analisis-de-datos/databricks/lakehouse-federation/definicion",
        "label": "Definición",
        "description": "Lakehouse Federation permite consultar fuentes externas gobernadas sin copiar necesariamente sus datos. Puede federar consultas a bases o acceder a catálogos externos según conector."
      },
      {
        "id": "analisis-de-datos/databricks/lakehouse-federation/connections-y-foreign-catalogs",
        "label": "Connections y foreign catalogs",
        "description": "CREATE CONNECTION registra una conexión; CREATE FOREIGN CATALOG expone un catálogo externo gobernado. Opciones y permisos dependen del tipo de fuente."
      },
      {
        "id": "analisis-de-datos/databricks/lakehouse-federation/pushdown-latencia-y-transferencia",
        "label": "Pushdown, latencia y transferencia",
        "description": "Pushdown delega operaciones compatibles al origen. Otras operaciones pueden ejecutarse en Databricks y transferir más filas."
      },
      {
        "id": "analisis-de-datos/databricks/lakehouse-federation/catalog-federation-hive-metastore-y-aws-glue",
        "label": "Catalog federation: Hive Metastore y AWS Glue",
        "description": "Catalog federation permite integrar metadatos externos compatibles para acceder a sus tablas, con reglas de gobierno y soporte según origen."
      }
    ]
  },
  {
    "key": "apache-iceberg-e-interoperabilidad",
    "label": "Apache Iceberg e interoperabilidad",
    "children": [
      {
        "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/definicion",
        "label": "Definición",
        "description": "Iceberg, Delta e Hudi son formatos de tabla abiertos con mecanismos distintos para gestionar metadatos y cambios. El soporte de lectura/escritura depende del motor."
      },
      {
        "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/snapshots-manifests-y-evolucion-de-iceberg",
        "label": "Snapshots, manifests y evolución de Iceberg",
        "description": "Iceberg usa snapshots y manifests para describir archivos y estados de la tabla. Schema evolution y partition evolution permiten cambios compatibles sin reinterpretar archivos anteriores de forma incorrecta."
      },
      {
        "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/managed-iceberg-foreign-iceberg-y-rest-catalog",
        "label": "Managed Iceberg, foreign Iceberg y REST Catalog",
        "description": "Unity Catalog admite modalidades Iceberg administradas y extranjeras según disponibilidad. Iceberg REST Catalog permite a motores compatibles descubrir y acceder a tablas mediante una API estándar."
      },
      {
        "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/delta-uniform",
        "label": "Delta UniForm",
        "description": "UniForm genera metadatos de interoperabilidad para que lectores Iceberg compatibles puedan acceder a datos de determinadas tablas Delta."
      },
      {
        "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/convert-to-delta",
        "label": "CONVERT TO DELTA",
        "description": "CONVERT TO DELTA registra archivos o tablas de formatos compatibles como Delta sin necesitar una reescritura completa en casos admitidos."
      }
    ]
  },
  {
    "key": "lakebase",
    "label": "Lakebase",
    "children": [
      {
        "id": "analisis-de-datos/databricks/lakebase/definicion",
        "label": "Definición",
        "description": "Lakebase ofrece PostgreSQL administrado para cargas operacionales OLTP integradas en Databricks. El lakehouse se orienta principalmente a análisis OLAP."
      },
      {
        "id": "analisis-de-datos/databricks/lakebase/proyectos-branches-y-compute",
        "label": "Proyectos, branches y compute",
        "description": "Lakebase proporciona entornos PostgreSQL administrados; sus modalidades compatibles permiten branches para aislar cambios y compute con escalado."
      },
      {
        "id": "analisis-de-datos/databricks/lakebase/conectividad-postgresql-y-autenticacion",
        "label": "Conectividad PostgreSQL y autenticación",
        "description": "Lakebase admite clientes PostgreSQL compatibles y autenticación según configuración. El endpoint PostgreSQL es diferente del HTTP path de un SQL Warehouse."
      },
      {
        "id": "analisis-de-datos/databricks/lakebase/synced-tables-y-aplicaciones",
        "label": "Synced tables y aplicaciones",
        "description": "Las synced tables acercan datos analíticos a PostgreSQL para servir aplicaciones en escenarios compatibles. Evalúa dirección, frecuencia y restricciones de sincronización."
      }
    ]
  },
  {
    "key": "calidad-y-observabilidad-de-datos",
    "label": "Calidad y observabilidad de datos",
    "children": [
      {
        "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/definicion",
        "label": "Definición",
        "description": "La calidad verifica si los datos cumplen reglas de negocio. La observabilidad ayuda a detectar cambios, fallos y retrasos en los productos de datos."
      },
      {
        "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/completitud-unicidad-validez-y-consistencia",
        "label": "Completitud, unicidad, validez y consistencia",
        "description": "Completitud mide campos presentes, unicidad claves no repetidas, validez reglas de dominio y consistencia relaciones entre datos."
      },
      {
        "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/constraints-y-quarantine-tables",
        "label": "Constraints y quarantine tables",
        "description": "Las restricciones de tabla rechazan ciertas escrituras inválidas; una cuarentena conserva registros para investigación. Expectations permiten controlar calidad en pipelines."
      },
      {
        "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/freshness-profiling-y-drift",
        "label": "Freshness, profiling y drift",
        "description": "Freshness mide antigüedad de datos; profiling resume distribución, nulos y otras métricas. Drift indica cambio en distribuciones respecto a una referencia."
      },
      {
        "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/data-contracts-sla-y-slo",
        "label": "Data contracts, SLA y SLO",
        "description": "Un contrato de datos fija esquema, semántica, calidad y responsabilidades; SLA/SLO definen compromisos u objetivos medibles de servicio."
      }
    ]
  },
  {
    "key": "system-tables-y-finops",
    "label": "System Tables y FinOps",
    "children": [
      {
        "id": "analisis-de-datos/databricks/system-tables-y-finops/definicion",
        "label": "Definición",
        "description": "Las system tables exponen telemetría de uso, auditoría y recursos según cuenta y región. FinOps usa esa información para controlar y atribuir costos."
      },
      {
        "id": "analisis-de-datos/databricks/system-tables-y-finops/billing-usage-y-list-prices",
        "label": "Billing usage y list prices",
        "description": "system.billing.usage contiene consumo facturable; system.billing.list_prices registra precios de lista con vigencia y SKU. Una DBU mide consumo de plataforma según producto."
      },
      {
        "id": "analisis-de-datos/databricks/system-tables-y-finops/auditoria-query-history-y-lineage",
        "label": "Auditoría, query history y lineage",
        "description": "Las tablas de auditoría, historial de consultas y linaje permiten investigar acciones, consultas y dependencias registradas."
      },
      {
        "id": "analisis-de-datos/databricks/system-tables-y-finops/historial-de-compute-y-lakeflow-jobs",
        "label": "Historial de compute y Lakeflow Jobs",
        "description": "Los esquemas de sistema disponibles contienen metadatos o timelines de compute y jobs para analizar ejecuciones, estados y uso."
      },
      {
        "id": "analisis-de-datos/databricks/system-tables-y-finops/budgets-tags-chargeback-y-showback",
        "label": "Budgets, tags, chargeback y showback",
        "description": "Presupuestos y etiquetas ayudan a asignar consumo por equipo o proyecto. Showback informa costo; chargeback lo imputa internamente."
      }
    ]
  },
  {
    "key": "sql-avanzado",
    "label": "SQL avanzado",
    "children": [
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/definicion",
        "label": "Definición",
        "description": "Databricks SQL incorpora extensiones para transformar datos, parametrizar consultas y ejecutar lógica procedural. Comprueba la disponibilidad por Runtime y warehouse."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/sql-scripting-variables-y-control-de-flujo",
        "label": "SQL scripting, variables y control de flujo",
        "description": "SQL scripting agrupa sentencias en bloques y permite variables, condiciones y bucles. Sirve para lógica secuencial sin salir de SQL."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/create-procedure-call-y-condition-handlers",
        "label": "CREATE PROCEDURE, CALL y condition handlers",
        "description": "Los procedimientos encapsulan lógica SQL invocable con CALL; los condition handlers gestionan excepciones dentro de bloques compatibles."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/udf-y-udtf-sql",
        "label": "UDF y UDTF SQL",
        "description": "Una UDF escalar devuelve un valor; una UDTF devuelve un conjunto de filas. Pueden registrar reglas reutilizables con permisos."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/parameter-markers-e-identifier",
        "label": "Parameter markers e IDENTIFIER",
        "description": "Los parameter markers enlazan valores; IDENTIFIER convierte una expresión permitida en un identificador SQL, por ejemplo el nombre de una tabla."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/pivot-y-unpivot",
        "label": "PIVOT y UNPIVOT",
        "description": "PIVOT transforma valores de una dimensión en columnas con una agregación. UNPIVOT convierte columnas seleccionadas en filas."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/higher-order-functions-y-lambdas",
        "label": "Higher-order functions y lambdas",
        "description": "Las funciones de orden superior aplican una expresión lambda a elementos de colecciones, como transform y filter. Evitan explotar filas cuando no es necesario."
      },
      {
        "id": "analisis-de-datos/databricks/sql-avanzado/metadatos-show-describe-y-information-schema",
        "label": "Metadatos: SHOW, DESCRIBE y INFORMATION_SCHEMA",
        "description": "SHOW enumera objetos; DESCRIBE expone estructura y detalles; information schema permite consultar metadatos con SQL."
      }
    ]
  },
  {
    "key": "analisis-especializado",
    "label": "Análisis especializado",
    "children": [
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/definicion",
        "label": "Definición",
        "description": "Databricks admite análisis estadístico, geoespacial, temporal y de datos no estructurados con funciones y servicios especializados. Selecciona el tipo y motor adecuados."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/geoespacial-geometry-geography-st-y-h3",
        "label": "Geoespacial: GEOMETRY, GEOGRAPHY, ST y H3",
        "description": "GEOMETRY modela coordenadas planas según referencia espacial; GEOGRAPHY representa coordenadas geográficas en entornos compatibles. H3 indexa el espacio en celdas jerárquicas."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/series-temporales-y-resampling",
        "label": "Series temporales y resampling",
        "description": "El análisis temporal agrupa por intervalos y calcula comparaciones; resampling ajusta la frecuencia de observaciones. Para fechas faltantes puede necesitarse un calendario."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/estadistica-y-percentiles",
        "label": "Estadística y percentiles",
        "description": "Correlación mide asociación lineal, desviación estándar dispersión y percentiles posición en una distribución. La correlación no prueba causalidad."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/cohortes-retencion-y-funnels",
        "label": "Cohortes, retención y funnels",
        "description": "Las cohortes agrupan entidades por evento inicial; retención mide regreso a un periodo posterior; un funnel mide progresión por pasos definidos."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/datos-no-estructurados-y-ai-functions",
        "label": "Datos no estructurados y AI Functions",
        "description": "Documentos, imágenes y audio pueden almacenarse en volumes y procesarse con modelos o AI Functions compatibles. Conserva referencias al original y resultados derivados."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/tiempo-real-y-baja-latencia",
        "label": "Tiempo real y baja latencia",
        "description": "El procesamiento de baja latencia reduce el tiempo entre evento y resultado. Las capacidades real-time, endpoints y compute de servicio tienen requisitos específicos."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/retencion-por-cohorte",
        "label": "Retención por cohorte",
        "description": "La retención mide cuántas entidades de una población inicial regresan en un periodo posterior. Cuenta clientes distintos, no pedidos."
      },
      {
        "id": "analisis-de-datos/databricks/analisis-especializado/funnel-de-conversion",
        "label": "Funnel de conversión",
        "description": "Un funnel calcula la progresión de entidades entre etapas definidas. Si el orden temporal es importante, comprueba que cada etapa ocurra después de la anterior."
      }
    ]
  },
  {
    "key": "devops-y-dataops",
    "label": "DevOps y DataOps",
    "children": [
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/definicion",
        "label": "Definición",
        "description": "DevOps y DataOps gestionan cambios reproducibles de código, infraestructura y datos. Incluyen versionado, pruebas, despliegue y operación."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/git-y-ci-cd",
        "label": "Git y CI/CD",
        "description": "Git registra cambios; CI valida código con pruebas; CD despliega versiones aprobadas a entornos. GitHub, GitLab y Azure DevOps pueden ejecutar estos flujos."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/declarative-automation-bundles",
        "label": "Declarative Automation Bundles",
        "description": "Los bundles (antes Asset Bundles) definen recursos Databricks y código con configuración YAML versionada. Permiten validar, desplegar y ejecutar por target."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/variables-targets-y-configuracion-yaml",
        "label": "Variables, targets y configuración YAML",
        "description": "Los targets permiten variar configuración por entorno; variables parametrizan valores como catálogo y tamaño. YAML representa recursos y dependencias declarativas."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/terraform-e-infraestructura-como-codigo",
        "label": "Terraform e infraestructura como código",
        "description": "Terraform declara recursos y conserva estado para reconciliar infraestructura. Se usa para configurar recursos cloud y Databricks con providers compatibles."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/testing-unit-integration-y-data-quality",
        "label": "Testing: unit, integration y data quality",
        "description": "Las pruebas unitarias verifican reglas aisladas, las de integración conectan componentes y las de calidad verifican datos resultantes."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/autenticacion-de-automatizacion-y-sdk",
        "label": "Autenticación de automatización y SDK",
        "description": "CLI, SDK y REST automatizan operaciones; OAuth M2M con service principals es una opción para procesos no interactivos."
      },
      {
        "id": "analisis-de-datos/databricks/devops-y-dataops/logging-auditoria-y-observabilidad-de-despliegues",
        "label": "Logging, auditoría y observabilidad de despliegues",
        "description": "Los logs registran eventos operativos; la auditoría registra acciones de seguridad; la observabilidad relaciona ejecuciones, datos y métricas."
      }
    ]
  },
  {
    "key": "machine-learning-y-mlflow",
    "label": "Machine Learning y MLflow",
    "children": [
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/definicion",
        "label": "Definición",
        "description": "Databricks integra entrenamiento, seguimiento de experimentos, registro y despliegue de modelos. MLflow permite registrar información del ciclo de vida del modelo."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/entrenamiento-evaluacion-e-inferencia",
        "label": "Entrenamiento, evaluación e inferencia",
        "description": "Entrenar ajusta parámetros; evaluar estima calidad con datos reservados; inferir genera predicciones sobre entradas nuevas. scikit-learn, XGBoost y Spark MLlib cubren distintos escenarios."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/mlflow-experiments-runs-y-artifacts",
        "label": "MLflow experiments, runs y artifacts",
        "description": "Un experiment reúne runs. Cada run puede guardar parámetros, métricas y artefactos, además de referencias al modelo."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/model-registry-versiones-y-aliases",
        "label": "Model Registry, versiones y aliases",
        "description": "El registro identifica modelos y sus versiones; los aliases permiten referenciar versiones por una etiqueta reutilizable, por ejemplo champion."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/feature-engineering-y-feature-store",
        "label": "Feature engineering y Feature Store",
        "description": "Las feature tables contienen variables reutilizables con claves y, cuando aplica, timestamps para entrenamiento e inferencia."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/automl-y-seleccion-de-modelos",
        "label": "AutoML y selección de modelos",
        "description": "AutoML automatiza pruebas de candidatos y genera resultados de experimentación según configuración y disponibilidad. No sustituye la elección correcta de variable objetivo y evaluación."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/model-serving-y-endpoints",
        "label": "Model Serving y endpoints",
        "description": "Model Serving ofrece endpoints administrados para inferencia. Los clientes envían entradas según la firma y reciben predicciones."
      },
      {
        "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/mlops-data-drift-y-model-drift",
        "label": "MLOps, data drift y model drift",
        "description": "MLOps organiza despliegue, monitoreo y reentrenamiento. Data drift detecta cambios de entradas y model drift cambios en comportamiento o rendimiento del modelo."
      }
    ]
  },
  {
    "key": "inteligencia-artificial-generativa",
    "label": "Inteligencia artificial generativa",
    "children": [
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/definicion",
        "label": "Definición",
        "description": "La IA generativa produce respuestas o contenido mediante modelos. Databricks integra APIs, búsqueda, despliegue, evaluación y gobernanza para aplicaciones de IA."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/llms-prompting-e-inferencia",
        "label": "LLMs, prompting e inferencia",
        "description": "Un LLM genera texto condicionado por un prompt. Los parámetros de inferencia afectan comportamiento, longitud y costos."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/foundation-model-apis-y-ai-functions",
        "label": "Foundation Model APIs y AI Functions",
        "description": "Foundation Model APIs permiten consumir modelos compatibles mediante endpoints; las AI Functions incorporan inferencia y transformaciones de IA en SQL según disponibilidad."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/embeddings-y-ai-search",
        "label": "Embeddings y AI Search",
        "description": "Un embedding representa contenido como vector numérico. AI Search (búsqueda vectorial) indexa datos y recupera elementos similares con métricas y filtros compatibles."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/rag",
        "label": "RAG",
        "description": "Retrieval-Augmented Generation recupera evidencia externa y la incorpora al contexto de generación. Se usa para responder con información específica del dominio."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/agentes-y-tool-calling",
        "label": "Agentes y tool calling",
        "description": "Un agente puede invocar herramientas autorizadas para obtener datos o ejecutar acciones, bajo reglas de control. Tool calling estructura las solicitudes a funciones externas."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/evaluacion-costos-y-unity-gateway",
        "label": "Evaluación, costos y Unity Gateway",
        "description": "Evalúa exactitud, seguridad, relevancia, latencia y costo; Unity Gateway (antes Unity AI Gateway) ayuda a aplicar controles y observabilidad según endpoints y configuración."
      },
      {
        "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/databricks-apps",
        "label": "Databricks Apps",
        "description": "Databricks Apps permite desplegar aplicaciones que usan recursos y datos autorizados de la plataforma. La identidad de la aplicación y del usuario determinan permisos según configuración."
      }
    ]
  },
  {
    "key": "integraciones-externas",
    "label": "Integraciones externas",
    "children": [
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/definicion",
        "label": "Definición",
        "description": "Databricks se conecta con herramientas de extracción, transformación, BI, orquestación y desarrollo. Selecciona conectores por responsabilidad, autenticación y soporte."
      },
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/dbt",
        "label": "dbt",
        "description": "dbt transforma datos con modelos SQL, dependencias y pruebas. El adaptador de Databricks ejecuta modelos sobre compute compatible."
      },
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/airflow-y-azure-data-factory",
        "label": "Airflow y Azure Data Factory",
        "description": "Airflow y ADF orquestan procesos externos y pueden iniciar jobs o notebooks Databricks. Lakeflow Jobs también puede gestionar dependencias internas."
      },
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/fivetran-airbyte-y-kafka",
        "label": "Fivetran, Airbyte y Kafka",
        "description": "Fivetran y Airbyte aportan conectores de ingesta; Kafka transporta eventos. Evalúa capacidades de CDC, latencia, costo y recuperación."
      },
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/clientes-bi-y-sql-connector-for-python",
        "label": "Clientes BI y SQL Connector for Python",
        "description": "Power BI, Tableau y Looker pueden usar conectores compatibles; SQL Connector for Python ejecuta consultas en un warehouse. JDBC/ODBC ofrecen interfaces estándar para otros clientes."
      },
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/ci-cd-externo-y-terraform",
        "label": "CI/CD externo y Terraform",
        "description": "GitHub Actions, Azure DevOps y Jenkins pueden ejecutar validaciones, bundles y Terraform. Las credenciales deben gestionarse mediante identidades y secretos autorizados."
      },
      {
        "id": "analisis-de-datos/databricks/integraciones-externas/migraciones-de-snowflake-redshift-teradata-y-hadoop",
        "label": "Migraciones de Snowflake, Redshift, Teradata y Hadoop",
        "description": "Migrar implica inventario de fuentes, conversión de SQL, movimiento de datos y validación de semántica, costos y permisos."
      }
    ]
  },
  {
    "key": "arquitectura-empresarial",
    "label": "Arquitectura empresarial",
    "children": [
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/definicion",
        "label": "Definición",
        "description": "La arquitectura empresarial define cómo se organizan datos, servicios, equipos y controles para cumplir requisitos a escala. Incluye diseño lógico y operativo."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/star-schema-snowflake-schema-y-data-vault",
        "label": "Star schema, Snowflake schema y Data Vault",
        "description": "Star schema organiza hechos y dimensiones; snowflake schema normaliza dimensiones relacionadas; Data Vault separa claves de negocio, relaciones e históricos en hubs, links y satellites."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/data-mesh-data-fabric-y-data-products",
        "label": "Data Mesh, Data Fabric y data products",
        "description": "Data Mesh enfatiza responsabilidad por dominio y productos de datos; Data Fabric busca integrar acceso, metadatos y automatización a través de sistemas."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/data-ownership-y-stewardship",
        "label": "Data ownership y stewardship",
        "description": "Ownership asigna responsabilidad por decisiones y acceso; stewardship mantiene definiciones, calidad y políticas. Las responsabilidades pueden distribuirse por dominio."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/escalabilidad-disponibilidad-y-resiliencia",
        "label": "Escalabilidad, disponibilidad y resiliencia",
        "description": "Escalabilidad mantiene servicio al crecer la carga; disponibilidad mide acceso; resiliencia permite recuperarse de fallos. Diseña mecanismos de recuperación y pruebas."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/lakebridge-y-modernizacion",
        "label": "Lakebridge y modernización",
        "description": "Lakebridge ofrece herramientas para evaluar y asistir migraciones hacia Databricks. La conversión automatizada necesita revisión, pruebas y planificación del corte."
      },
      {
        "id": "analisis-de-datos/databricks/arquitectura-empresarial/well-architected-lakehouse",
        "label": "Well-Architected Lakehouse",
        "description": "El enfoque Well-Architected revisa decisiones de seguridad, operación, confiabilidad, rendimiento, costos y otros aspectos de arquitectura."
      }
    ]
  }
];
