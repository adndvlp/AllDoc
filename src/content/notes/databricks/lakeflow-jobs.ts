// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/definicion",
    "remember": "Un job coordina; una task realiza una unidad de trabajo.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/definicion/1",
        "title": "Crear un job de prueba",
        "code": "",
        "steps": [
          "Crea un job desde Jobs & Pipelines.",
          "Añade una tarea de notebook con `print('ok')` y compute autorizado.",
          "Ejecuta Run now."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una ejecución exitosa con salida ok.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/dependencias-y-ejecucion-paralela",
    "remember": "Las dependencias definen qué debe terminar antes de empezar.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/dependencias-y-ejecucion-paralela/1",
        "title": "Orquestar Bronze, Silver y Gold",
        "code": "",
        "steps": [
          "Añade tareas bronze, silver y gold.",
          "Configura silver dependiendo de bronze y gold dependiendo de silver.",
          "Ejecuta el job y abre su DAG."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Las tres tareas se ejecutan en ese orden si terminan correctamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/schedules-y-triggers",
    "remember": "Configura la zona horaria explícitamente.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/schedules-y-triggers/1",
        "title": "Programar la actualización diaria",
        "code": "",
        "steps": [
          "Abre el job de prueba y añade un schedule diario a las 06:00.",
          "Selecciona America/Mexico_City si corresponde.",
          "Comprueba la próxima ejecución mostrada."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El horario se expresa en la zona seleccionada; no depende de la hora de la notebook.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/job-parameters-y-task-values",
    "remember": "Para datasets grandes comparte una tabla, no un task value.",
    "note": "Ejecuta en contexto de job; sustituye task_key por la clave real.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/job-parameters-y-task-values/1",
        "title": "Pasar el conteo a una tarea siguiente",
        "language": "python",
        "code": "dbutils.jobs.taskValues.set(key='n_orders',value=spark.table('orders').count())",
        "hint": "",
        "textOutput": "Dentro de una tarea de job, n_orders queda en 8; otra tarea puede usar `{{tasks.<task_key>.values.n_orders}}`.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/retries-timeouts-y-repair-runs",
    "remember": "Un retry seguro requiere tareas idempotentes.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/retries-timeouts-y-repair-runs/1",
        "title": "Reparar una tarea fallida",
        "code": "",
        "steps": [
          "Crea un job con dos tareas dependientes y provoca un error controlado en la segunda.",
          "Corrige el notebook.",
          "Usa Repair run y revisa qué tareas se repiten."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se completa la ejecución reparada según dependencias y configuración.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/condiciones-for-each-y-compute-de-jobs",
    "remember": "El control de flujo del job no sustituye las reglas de datos dentro de Spark.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/condiciones-for-each-y-compute-de-jobs/1",
        "title": "Saltar una exportación vacía",
        "code": "",
        "steps": [
          "En una tarea calcula n_orders como task value.",
          "Configura If/else para comparar ese valor con 0.",
          "Conecta la exportación solo a la rama verdadera."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Con n_orders=8 se ejecuta la exportación; con 0 se omite.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakeflow-jobs/run-history-logs-notificaciones-e-integracion",
    "remember": "Registra run_id para rastrear una ejecución.",
    "examples": [
      {
        "id": "databricks/lakeflow-jobs/run-history-logs-notificaciones-e-integracion/1",
        "title": "Inspeccionar un fallo de job",
        "code": "",
        "steps": [
          "Abre Runs y selecciona una ejecución fallida.",
          "Abre la tarea con error y revisa su salida.",
          "Configura una notificación de fallo a un destino autorizado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se identifica la tarea causante y se configura el aviso para futuras ejecuciones.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
