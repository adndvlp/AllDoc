// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/definicion",
    "remember": "No confundas resultados correctos con resultados rápidos.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/definicion/1",
        "title": "Inspeccionar el plan de un filtro",
        "language": "sql",
        "code": "EXPLAIN FORMATTED SELECT * FROM orders WHERE customer_id=1;",
        "hint": "",
        "textOutput": "Plan con una lectura y filtro; los operadores concretos dependen del entorno.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/catalyst-aqe-y-photon",
    "remember": "Photon no acelera necesariamente toda UDF ni toda operación.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/catalyst-aqe-y-photon/1",
        "title": "Comparar planes y ejecución",
        "code": "",
        "steps": [
          "Ejecuta una agregación representativa.",
          "Abre Query Profile o Spark UI.",
          "Observa operadores y si se empleó Photon donde se indique."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se obtiene evidencia del motor y plan ejecutado, no una mejora supuesta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/partitions-shuffle-y-data-skew",
    "remember": "Una clave muy frecuente puede concentrar trabajo en pocas tareas.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/partitions-shuffle-y-data-skew/1",
        "title": "Detectar una clave concentrada",
        "language": "python",
        "code": "spark.table('orders').groupBy('customer_id').count().orderBy(F.desc('count')).show()",
        "hint": "",
        "textOutput": "Cliente 1 tiene 3 filas, 2 y 3 tienen 2, 4 tiene 1; es una distribución pequeña ilustrativa.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/broadcast-sort-merge-y-shuffle-hash-joins",
    "remember": "No fuerces broadcast de una tabla que no cabe en memoria.",
    "note": "AQE y el compute pueden modificar el plan efectivo.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/broadcast-sort-merge-y-shuffle-hash-joins/1",
        "title": "Sugerir broadcast de una dimensión pequeña",
        "language": "python",
        "code": "spark.table('orders').join(F.broadcast(spark.table('customers')),'customer_id').explain()",
        "hint": "",
        "textOutput": "Plan con broadcast join si el motor admite el hint para esa unión.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/cache-persist-y-spilling",
    "remember": "Cachea solo datos reutilizados y libera recursos al terminar.",
    "note": "Usa compute que soporte cache de DataFrames; serverless puede restringirlo.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/cache-persist-y-spilling/1",
        "title": "Reutilizar un DataFrame filtrado",
        "language": "python",
        "code": "d=spark.table('orders').filter(\"status='completed'\").cache()\nprint(d.count(),d.agg(F.sum('amount')).first()[0])\nd.unpersist()",
        "hint": "",
        "textOutput": "6 y 950.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/small-files-data-skipping-y-predictive-optimization",
    "remember": "Evalúa el tamaño real de datos antes de optimizar.",
    "note": "En tablas managed elegibles, verifica si predictive optimization está habilitada antes de programar mantenimiento manual.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/small-files-data-skipping-y-predictive-optimization/1",
        "title": "Inspeccionar distribución física",
        "language": "sql",
        "code": "DESCRIBE DETAIL orders;",
        "hint": "",
        "textOutput": "Se observan numFiles y sizeInBytes; no hay un valor universal de archivos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/autoscaling-sizing-y-auto-termination",
    "remember": "Reducir tamaño puede aumentar duración y costo total.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/autoscaling-sizing-y-auto-termination/1",
        "title": "Configurar un entorno de desarrollo económico",
        "code": "",
        "steps": [
          "Abre un compute de laboratorio autorizado.",
          "Selecciona límites de escalado y apagado por inactividad compatibles.",
          "Ejecuta una consulta y observa tiempos y uso."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El entorno queda limitado según la política y termina cuando cumple las condiciones de inactividad.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/rendimiento-y-optimizacion/query-profile-spark-ui-y-metricas",
    "remember": "Empieza por el operador que concentra tiempo o datos.",
    "examples": [
      {
        "id": "databricks/rendimiento-y-optimizacion/query-profile-spark-ui-y-metricas/1",
        "title": "Localizar una operación costosa",
        "code": "",
        "steps": [
          "Ejecuta una consulta JOIN con agregación.",
          "Abre su perfil de ejecución.",
          "Revisa filas de entrada/salida y operadores de mayor duración."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se identifican puntos para investigar; una consulta pequeña puede no presentar cuellos de botella.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
