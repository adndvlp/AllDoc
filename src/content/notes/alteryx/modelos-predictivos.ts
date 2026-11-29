// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/definicion",
    "remember": "Separa entrenamiento y evaluación para evitar fuga de información.",
    "note": "Requiere herramientas Predictive y R compatibles; los datos son didácticos, no evaluación real.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/definicion/1",
        "title": "Entrenar un modelo lineal sencillo",
        "code": "",
        "steps": [
          "Usa modelo_lineal del anexo; Linear Regression con target y y predictor x; Score sobre x=5.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Predicción aproximadamente 11 para una relación lineal exacta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/regresion-lineal-y-logistica",
    "remember": "El objetivo determina el tipo de modelo.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/regresion-lineal-y-logistica/1",
        "title": "Estimar demanda",
        "code": "",
        "steps": [
          "Entrena Linear Regression con modelo_lineal y aplica Score a x=6.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Predicción aproximadamente 13.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/decision-tree-forest-model-y-boosted-model",
    "remember": "Compara desempeño fuera de entrenamiento.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/decision-tree-forest-model-y-boosted-model/1",
        "title": "Clasificar riesgo",
        "code": "",
        "steps": [
          "Usa modelo_clases del anexo, target clase y predictor x; Decision Tree o Forest Model, Score sobre x=2 y x=19.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se generan clases/probabilidades; el patrón esperado es bajo para x pequeño y alto para x grande, sin garantizar clasificación exacta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/naive-bayes-svm-y-neural-network",
    "remember": "Ajusta parámetros y preprocesamiento de acuerdo con el algoritmo.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/naive-bayes-svm-y-neural-network/1",
        "title": "Comparar clasificadores",
        "code": "",
        "steps": [
          "En modelo_clases usa partición de entrenamiento/prueba del anexo; ajusta Naive Bayes y SVM cuando admitan el esquema; Score en prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos conjuntos de predicciones comparables; no se presupone exactitud.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/score-y-model-comparison",
    "remember": "No evalúes solo sobre los registros usados para ajustar.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/score-y-model-comparison/1",
        "title": "Puntuar y comparar",
        "code": "",
        "steps": [
          "Entrena dos modelos con modelo_clases, reserva filas indicadas para prueba y usa Score/Model Comparison según compatibilidad.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Predicciones y métricas de comparación, variables según modelo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/create-samples-y-cross-validation",
    "remember": "La semilla y la estrategia de partición importan; no mezcles periodos futuros con pasado.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/create-samples-y-cross-validation/1",
        "title": "Separar entrenamiento",
        "code": "",
        "steps": [
          "Con modelo_clases de 20 filas, Create Samples con 80% entrenamiento y 20% validación si permite cantidades exactas.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Aproximadamente 16 y 4 filas; IDs dependen de asignación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/modelos-predictivos/oversample-field",
    "remember": "Aplícalo solamente al entrenamiento para no contaminar evaluación.",
    "examples": [
      {
        "id": "alteryx/modelos-predictivos/oversample-field/1",
        "title": "Rebalancear clases",
        "code": "",
        "steps": [
          "Text Input con 8 registros clase A y 2 B; Oversample Field sobre clase con objetivo de equilibrio según opciones.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La distribución de entrenamiento queda más equilibrada; el conteo depende de configuración.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
