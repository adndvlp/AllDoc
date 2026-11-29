// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/definicion",
    "remember": "Designer Desktop, Designer Cloud y Workspace Execution no son la misma experiencia.",
    "examples": [
      {
        "id": "alteryx/alteryx-one-y-cloud/definicion/1",
        "title": "Identificar entorno",
        "code": "",
        "steps": [
          "En un workspace autorizado consulta capacidades habilitadas y abre la experiencia de Designer disponible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se identifica qué herramientas pueden utilizarse en ese workspace.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/designer-cloud-y-live-query",
    "remember": "Las herramientas y funciones pueden diferir de Desktop.",
    "note": "Live Query requiere origen compatible y conexión autorizada.",
    "examples": [
      {
        "id": "alteryx/alteryx-one-y-cloud/designer-cloud-y-live-query/1",
        "title": "Filtrar ventas cloud",
        "code": "",
        "steps": [
          "Sube pedidos.csv a una conexión de pruebas compatible; abre workflow cloud, filtra completed y revisa salida.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas, si la experiencia y fuente admiten las operaciones.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/workspace-execution",
    "remember": "Revisa conectores, drivers y archivos antes de publicar.",
    "examples": [
      {
        "id": "alteryx/alteryx-one-y-cloud/workspace-execution/1",
        "title": "Ejecutar flujo portátil",
        "code": "",
        "steps": [
          "Vincula Designer al workspace de prueba; guarda flujo Text Input clientes → Count Records en Library y ejecuta mediante Workspace Execution.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Job completado con 6 si la configuración lo permite.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/app-builder",
    "remember": "No confundas app cloud con archivo YXWZ de Desktop.",
    "examples": [
      {
        "id": "alteryx/alteryx-one-y-cloud/app-builder/1",
        "title": "Crear una interfaz",
        "code": "",
        "steps": [
          "En App Builder de pruebas conecta un workflow cloud que filtra clientes por país; configura parámetro y tabla de resultados.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Seleccionar Mexico debería mostrar Ana y Luis si la app está correctamente conectada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/auto-insights",
    "remember": "Define medidas y dimensiones; una explicación sugerida no prueba causa.",
    "examples": [
      {
        "id": "alteryx/alteryx-one-y-cloud/auto-insights/1",
        "title": "Explorar ventas por país",
        "code": "",
        "steps": [
          "Carga resultado de ventas completadas por país en dataset autorizado, configura medida amount y dimensión country.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se pueden comparar Mexico 600, Spain 150 y USA 750 si la configuración es correcta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-one-y-cloud/machine-learning-cloud-y-colaboracion",
    "remember": "No presupongas equivalencia directa con Fit/Predict Desktop.",
    "note": "Requiere capacidad ML habilitada.",
    "examples": [
      {
        "id": "alteryx/alteryx-one-y-cloud/machine-learning-cloud-y-colaboracion/1",
        "title": "Publicar dataset de prueba",
        "code": "",
        "steps": [
          "Sube modelo_clases a workspace autorizado, configura objetivo y partición de evaluación en experiencia ML disponible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Un proyecto de modelo con métricas generadas; valores dependen de entrenamiento.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
