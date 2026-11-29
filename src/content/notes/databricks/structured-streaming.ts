// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/structured-streaming/definicion",
    "remember": "Una consulta streaming requiere una fuente y un destino compatibles.",
    "note": "Usa compute con soporte de streaming; crear s no inicia aún la escritura.",
    "examples": [
      {
        "id": "databricks/structured-streaming/definicion/1",
        "title": "Crear una fuente sintética de eventos",
        "language": "python",
        "code": "s=spark.readStream.format('rate').option('rowsPerSecond',1).load()\nprint(s.isStreaming)",
        "hint": "",
        "textOutput": "True; el esquema contiene timestamp y value.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/readstream-y-writestream",
    "remember": "Llama stop en pruebas continuas.",
    "note": "Prepara los CSV de la ficha Ingesta; usa checkpoint y destino nuevos para primera prueba.",
    "examples": [
      {
        "id": "databricks/structured-streaming/readstream-y-writestream/1",
        "title": "Procesar una fuente finita con AvailableNow",
        "language": "python",
        "code": "base=f'/Volumes/{spark.catalog.currentCatalog()}/alldoc_lab/lab_files'\ns=spark.readStream.schema(spark.table('orders').schema).option('header',True).csv(base+'/orders_csv')\nq=s.writeStream.option('checkpointLocation',base+'/ck_stream').trigger(availableNow=True).toTable('lab_stream')\nq.awaitTermination()",
        "hint": "",
        "textOutput": "8 filas en destino nuevo; la consulta termina al procesar los archivos disponibles.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/output-modes-y-triggers",
    "remember": "No todos los destinos ni consultas admiten todos los modos.",
    "examples": [
      {
        "id": "databricks/structured-streaming/output-modes-y-triggers/1",
        "title": "Elegir modo para un contador de eventos",
        "code": "",
        "steps": [
          "Configura una agregación streaming por estado.",
          "Si el destino soporta update, observa las filas cuyos conteos cambian.",
          "Usa append solo cuando las reglas de la consulta permitan resultados finales."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El modo define qué filas se escriben en cada avance; no cambia el significado del contador.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/event-time-processing-time-y-ventanas",
    "remember": "Define la zona horaria y el tiempo de evento antes de agrupar.",
    "examples": [
      {
        "id": "databricks/structured-streaming/event-time-processing-time-y-ventanas/1",
        "title": "Agrupar dos eventos en una ventana",
        "language": "sql",
        "code": "SELECT window(event_time,'5 minutes') AS w,COUNT(*) AS n FROM VALUES\n (TIMESTAMP'2026-09-01 10:01:00'),(TIMESTAMP'2026-09-01 10:03:00') AS t(event_time) GROUP BY 1;",
        "hint": "",
        "textOutput": "Una ventana de 10:00 a 10:05 con n=2, en la zona de sesión.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/watermarks-y-estado",
    "remember": "El retraso configurado no garantiza aceptar todos los eventos más tardíos.",
    "note": "Para escribir resultados usa un destino y modo compatibles con agregaciones de streaming.",
    "examples": [
      {
        "id": "databricks/structured-streaming/watermarks-y-estado/1",
        "title": "Definir una agregación con tolerancia a retrasos",
        "language": "python",
        "code": "s=spark.readStream.format('rate').load()\nconteos=s.withWatermark('timestamp','10 minutes').groupBy(F.window('timestamp','5 minutes')).count()\nprint(conteos.isStreaming)",
        "hint": "",
        "textOutput": "True; el plan define ventanas y watermark, sin iniciar una consulta.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/checkpoints-y-recuperacion",
    "remember": "Cambios incompatibles de fuente o estado pueden exigir una migración.",
    "examples": [
      {
        "id": "databricks/structured-streaming/checkpoints-y-recuperacion/1",
        "title": "Reiniciar una ingesta de prueba",
        "code": "",
        "steps": [
          "Ejecuta el flujo `lab_stream` hasta terminar.",
          "Vuelve a ejecutarlo con la misma ruta de checkpoint y destino.",
          "Comprueba el conteo si no agregaste archivos."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El conteo sigue en 8; se recupera el progreso anterior.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/foreachbatch-joins-y-deduplicacion",
    "remember": "foreachBatch ofrece ejecución al menos una vez: haz idempotente la escritura.",
    "examples": [
      {
        "id": "databricks/structured-streaming/foreachbatch-joins-y-deduplicacion/1",
        "title": "Planear un merge por microbatch",
        "code": "",
        "steps": [
          "Define una función que reciba batch_df y batch_id.",
          "Deduplica por clave y orden de evento dentro del lote.",
          "Aplica MERGE en Delta con lógica idempotente.",
          "Conecta la función con foreachBatch y un checkpoint único."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Reejecutar un microbatch no duplica pedidos cuando las reglas de merge son idempotentes.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/structured-streaming/monitoreo-de-streaming",
    "remember": "Distingue una fuente sin eventos de un flujo atrasado.",
    "note": "Usa q del ejemplo readStream/writeStream; no todos los campos aparecen en todos los entornos.",
    "examples": [
      {
        "id": "databricks/structured-streaming/monitoreo-de-streaming/1",
        "title": "Consultar progreso de una ejecución",
        "language": "python",
        "code": "print(q.lastProgress)",
        "hint": "",
        "textOutput": "Un diccionario de progreso de la última actualización, o None si aún no existe.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];
