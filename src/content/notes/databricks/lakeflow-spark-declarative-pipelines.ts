// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/definicion",
    "remember": "Describe qué tablas producir, no una secuencia manual de writes.",
    "note": "Código de archivo SQL de un pipeline configurado con catálogo y esquema de destino; sustituye <catalogo>.",
    "examples": [
      {
        "id": "databricks/lakeflow-spark-declarative-pipelines/definicion/1",
        "title": "Crear una materialized view en un pipeline",
        "language": "sql",
        "code": "CREATE OR REFRESH MATERIALIZED VIEW lab_pipeline_totals AS\nSELECT customer_id,SUM(amount) AS total FROM <catalogo>.alldoc_lab.orders WHERE status='completed' GROUP BY customer_id;",
        "hint": "",
        "textOutput": "Cuatro filas de totales (300,450,100,100).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/streaming-tables-y-materialized-views",
    "remember": "Una actualización de materialized view no siempre es incremental.",
    "note": "Requiere pipeline y archivos del ejemplo de ingesta; sustituye <catalogo>.",
    "examples": [
      {
        "id": "databricks/lakeflow-spark-declarative-pipelines/streaming-tables-y-materialized-views/1",
        "title": "Definir una tabla de streaming desde archivos",
        "language": "sql",
        "code": "CREATE OR REFRESH STREAMING TABLE lab_pipeline_raw AS\nSELECT * FROM STREAM read_files('/Volumes/<catalogo>/alldoc_lab/lab_files/orders_csv',format=>'csv',header=>true);",
        "hint": "",
        "textOutput": "En una primera actualización, 8 filas de origen.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/api-python-pyspark-pipelines-y-dag",
    "remember": "Una función decorada debe devolver un DataFrame; no ejecutar write ni collect dentro.",
    "note": "Usa un archivo Python del pipeline y sustituye <catalogo>; la API antigua dlt es heredada.",
    "examples": [
      {
        "id": "databricks/lakeflow-spark-declarative-pipelines/api-python-pyspark-pipelines-y-dag/1",
        "title": "Declarar una tabla derivada",
        "language": "python",
        "code": "from pyspark import pipelines as dp\n@dp.materialized_view\ndef lab_pipeline_completed():\n    return spark.table('<catalogo>.alldoc_lab.orders').filter(\"status='completed'\")",
        "hint": "",
        "textOutput": "Al ejecutar el pipeline se publica un resultado de 6 filas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/expectations-warn-drop-y-fail",
    "remember": "Elige la política según criticidad y conserva datos rechazados si se necesitan auditar.",
    "note": "Archivo de pipeline Databricks; expectations son extensiones de Lakeflow.",
    "examples": [
      {
        "id": "databricks/lakeflow-spark-declarative-pipelines/expectations-warn-drop-y-fail/1",
        "title": "Descartar importes negativos",
        "language": "python",
        "code": "from pyspark import pipelines as dp\n@dp.materialized_view\n@dp.expect_or_drop('monto_valido','amount >= 0')\ndef lab_valid_orders():\n    return spark.table('<catalogo>.alldoc_lab.orders')",
        "hint": "",
        "textOutput": "8 filas válidas; una fila de prueba negativa sería descartada y registrada en métricas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/auto-cdc-y-snapshots",
    "remember": "No ordenes cambios por hora de llegada si existe una secuencia fiable de origen.",
    "note": "Requiere Lakeflow compatible con AUTO CDC; consulta la referencia SQL/Python para la configuración concreta.",
    "examples": [
      {
        "id": "databricks/lakeflow-spark-declarative-pipelines/auto-cdc-y-snapshots/1",
        "title": "Actualizar una dimensión con eventos fuera de orden",
        "code": "",
        "steps": [
          "Configura una streaming table destino y un origen con customer_id, país, secuencia y operación.",
          "Define un flujo AUTO CDC con KEYS(customer_id) y SEQUENCE BY secuencia; usa SCD Type 2 si necesitas historial.",
          "Envía secuencias 2 y 1 para el mismo cliente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El historial se construye según la secuencia de negocio, no según el orden de llegada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-spark-declarative-pipelines/actualizacion-incremental-full-refresh-y-event-log",
    "remember": "Full refresh puede perder datos históricos si la fuente ya no los conserva.",
    "examples": [
      {
        "id": "databricks/lakeflow-spark-declarative-pipelines/actualizacion-incremental-full-refresh-y-event-log/1",
        "title": "Inspeccionar una actualización",
        "code": "",
        "steps": [
          "Ejecuta el pipeline de laboratorio.",
          "Abre el gráfico de dependencias y selecciona un dataset.",
          "Revisa estado, filas y métricas de expectations en el historial o event log."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se observa el estado de cada dataset y la política aplicada a filas inválidas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
