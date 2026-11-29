// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/definicion",
    "remember": "No está garantizado que se incluya en Designer base.",
    "examples": [
      {
        "id": "alteryx/intelligence-suite-y-ml-asistido/definicion/1",
        "title": "Comprobar disponibilidad",
        "code": "",
        "steps": [
          "Abre Tool Palette y localiza Machine Learning, Text Mining y Computer Vision.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Las herramientas habilitadas aparecen utilizables; las no licenciadas pueden aparecer bloqueadas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/data-health-feature-types-y-build-features",
    "remember": "No incluyas IDs o información posterior al evento como predictores sin justificación.",
    "examples": [
      {
        "id": "alteryx/intelligence-suite-y-ml-asistido/data-health-feature-types-y-build-features/1",
        "title": "Preparar variables",
        "code": "",
        "steps": [
          "Usa modelo_clases; revisa Data Health, marca x como numérico y clase como objetivo según herramienta; excluye id.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se conservan las variables pertinentes para el modelado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/assisted-modeling-fit-y-predict",
    "remember": "Conserva el mismo preprocesamiento y esquema al predecir.",
    "examples": [
      {
        "id": "alteryx/intelligence-suite-y-ml-asistido/assisted-modeling-fit-y-predict/1",
        "title": "Clasificar nuevas filas",
        "code": "",
        "steps": [
          "Configura Assisted Modeling para modelo_clases, objetivo clase; separa prueba; Fit y Predict sobre x=2 y x=19 según la interfaz.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Salida con predicción para cada fila; clase esperada acorde al patrón de entrenamiento, no garantía exacta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/intelligence-suite-y-ml-asistido/seleccion-y-evaluacion-de-modelos",
    "remember": "El test final no se usa para elegir parámetros.",
    "examples": [
      {
        "id": "alteryx/intelligence-suite-y-ml-asistido/seleccion-y-evaluacion-de-modelos/1",
        "title": "Comparar dos configuraciones",
        "code": "",
        "steps": [
          "Con modelo_clases, entrena dos modelos sobre la misma partición y compara métrica de clasificación en prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos métricas comparables; no se afirma un ganador sin ejecutar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
