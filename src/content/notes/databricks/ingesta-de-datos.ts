// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/definicion",
    "remember": "Ingestar no es lo mismo que transformar.",
    "note": "Requiere el volumen lab_files y WRITE VOLUME; solo reemplaza el directorio de práctica indicado.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/definicion/1",
        "title": "Preparar una fuente de laboratorio",
        "language": "python",
        "code": "catalogo=spark.catalog.currentCatalog()\nruta=f'/Volumes/{catalogo}/alldoc_lab/lab_files/orders_csv'\nspark.table('orders').write.mode('overwrite').option('header',True).csv(ruta)",
        "hint": "",
        "textOutput": "Se crean archivos CSV con encabezado que contienen los 8 pedidos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/carga-de-archivos-y-tablas-externas",
    "remember": "Un archivo cargado no es automáticamente una tabla.",
    "note": "No uses inferencia de esquema para importes de producción.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/carga-de-archivos-y-tablas-externas/1",
        "title": "Leer el CSV preparado",
        "language": "python",
        "code": "csv_orders=spark.read.option('header',True).schema(spark.table('orders').schema).csv(ruta)\nprint(csv_orders.count())",
        "hint": "",
        "textOutput": "8 filas si ruta apunta a los CSV de la ficha anterior.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/copy-into",
    "remember": "El seguimiento de archivos no deduplica registros de negocio repetidos.",
    "note": "Sustituye <catalogo>, usa los CSV preparados y no regeneres archivos entre ejecuciones. Verifica el esquema de destino.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/copy-into/1",
        "title": "Cargar pedidos CSV",
        "language": "sql",
        "code": "CREATE TABLE IF NOT EXISTS lab_copy (order_id INT,customer_id INT,amount DECIMAL(10,2),order_date DATE,status STRING,coupon_code STRING) USING DELTA;\nCOPY INTO lab_copy FROM '/Volumes/<catalogo>/alldoc_lab/lab_files/orders_csv'\nFILEFORMAT = CSV FORMAT_OPTIONS ('header'='true');\nSELECT COUNT(*) FROM lab_copy;",
        "hint": "",
        "textOutput": "8 en una tabla nueva; repetir con los mismos archivos conserva 8.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/auto-loader-y-cloudfiles",
    "remember": "Mantén checkpoints separados por flujo y destino.",
    "note": "Requiere compute compatible con streaming; no borres solo el checkpoint para repetir.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/auto-loader-y-cloudfiles/1",
        "title": "Ingerir los CSV de práctica de forma incremental",
        "language": "python",
        "code": "base=f'/Volumes/{spark.catalog.currentCatalog()}/alldoc_lab/lab_files'\ns=(spark.readStream.format('cloudFiles').option('cloudFiles.format','csv').option('header',True)\n   .schema(spark.table('orders').schema).load(base+'/orders_csv'))\nq=(s.writeStream.option('checkpointLocation',base+'/ck_auto').trigger(availableNow=True).toTable('lab_auto'))\nq.awaitTermination()",
        "hint": "La fuente cloudFiles descubre archivos y el checkpoint conserva el progreso entre ejecuciones.",
        "textOutput": "8 filas en lab_auto en la primera ejecución con checkpoint y destino nuevos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/schema-evolution-y-rescued-data",
    "remember": "No confundas rescate de tipos con validación de negocio.",
    "note": "El comportamiento depende del formato y modo; no reutilices el checkpoint del flujo anterior.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/schema-evolution-y-rescued-data/1",
        "title": "Revisar una ingesta con columnas inesperadas",
        "code": "",
        "steps": [
          "En un flujo de prueba configura inferencia de esquema con schemaLocation y modo de evolución `rescue`.",
          "Añade un archivo con una columna extra.",
          "Inspecciona `_rescued_data` de la tabla."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El campo inesperado queda disponible para revisión, según las opciones configuradas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/lakeflow-connect-y-conectores-jdbc",
    "remember": "No guardes contraseñas en texto claro ni sobrecargues el origen.",
    "note": "Requiere red, credenciales, permisos y fuente compatibles; algunos conectores requieren configuración de CDC en origen.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/lakeflow-connect-y-conectores-jdbc/1",
        "title": "Configurar ingesta desde PostgreSQL",
        "code": "",
        "steps": [
          "Registra la conexión autorizada a una base de prueba.",
          "Selecciona tablas y destino en un pipeline de ingesta Lakeflow Connect compatible.",
          "Ejecuta la carga inicial y revisa el estado de sincronización."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Las tablas seleccionadas aparecen en el destino y se informa el estado de ingesta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/kafka-y-event-hubs",
    "remember": "El offset identifica la posición en una partición, no el ID de negocio.",
    "note": "Event Hubs requiere configuración SASL/TLS acorde con el proveedor.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/kafka-y-event-hubs/1",
        "title": "Inspeccionar eventos de prueba",
        "code": "",
        "steps": [
          "Crea un topic de prueba con mensajes JSON de pedidos.",
          "Configura una fuente Kafka de Structured Streaming con broker, topic y autenticación autorizados.",
          "Convierte value a string y parsea JSON con un esquema."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se obtienen columnas de negocio y metadatos de offsets.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/ingesta-de-datos/cdc-e-idempotencia",
    "remember": "La clave de negocio y el orden de cambios importan más que el nombre del archivo.",
    "examples": [
      {
        "id": "databricks/ingesta-de-datos/cdc-e-idempotencia/1",
        "title": "Diseñar un reintento sin duplicar pedidos",
        "code": "",
        "steps": [
          "Recibe dos veces el evento `order_id=101, amount=110`.",
          "Aplica MERGE por order_id sobre una copia de orders.",
          "Repite el mismo evento y cuenta filas con ese ID."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Sigue existiendo una sola fila para 101 con monto 110.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
