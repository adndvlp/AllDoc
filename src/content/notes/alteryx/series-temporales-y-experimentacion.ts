// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/definicion",
    "remember": "La unidad temporal y el diseño de comparación deben ser coherentes.",
    "examples": [
      {
        "id": "alteryx/series-temporales-y-experimentacion/definicion/1",
        "title": "Preparar serie mensual",
        "code": "",
        "steps": [
          "Usa serie_mensual del anexo; Sort por mes y TS Plot con frecuencia mensual.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Serie de 36 observaciones de enero 2023 a diciembre 2025.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/arima-ets-y-ts-forecast",
    "remember": "No confundas ajuste histórico con pronóstico validado.",
    "note": "Requiere herramientas Time Series.",
    "examples": [
      {
        "id": "alteryx/series-temporales-y-experimentacion/arima-ets-y-ts-forecast/1",
        "title": "Pronosticar próximos meses",
        "code": "",
        "steps": [
          "Entrena ETS o ARIMA con serie_mensual, frecuencia mensual, después TS Forecast con horizonte 3.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Tres periodos futuros enero-marzo 2026 con pronósticos; valores dependen del modelo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/ts-filler-y-ts-compare",
    "remember": "Un periodo ausente no implica ventas cero automáticamente.",
    "examples": [
      {
        "id": "alteryx/series-temporales-y-experimentacion/ts-filler-y-ts-compare/1",
        "title": "Detectar hueco",
        "code": "",
        "steps": [
          "Quita marzo 2024 de serie_mensual; usa TS Filler para frecuencia mensual y revisa estrategia de imputación.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se restaura la secuencia de 36 meses; el valor imputado depende de configuración.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/ab-controls-ab-treatments-y-ab-analysis",
    "remember": "Un efecto descriptivo no basta para afirmar significancia.",
    "note": "El ejemplo es mínimo conceptual; para inferencia y configuración completa usa muestra oficial de la herramienta.",
    "examples": [
      {
        "id": "alteryx/series-temporales-y-experimentacion/ab-controls-ab-treatments-y-ab-analysis/1",
        "title": "Comparar intervención",
        "code": "",
        "steps": [
          "Usa ab_prueba del anexo; configura grupos, fecha de intervención y ventas; AB Analysis según formato y controles requeridos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Diferencia descriptiva de cambios: (120-100)-(105-100)=15.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/series-temporales-y-experimentacion/ts-model-factory-y-ts-forecast-factory",
    "remember": "Cada grupo necesita una serie suficiente y una frecuencia coherente.",
    "examples": [
      {
        "id": "alteryx/series-temporales-y-experimentacion/ts-model-factory-y-ts-forecast-factory/1",
        "title": "Pronosticar dos segmentos",
        "code": "",
        "steps": [
          "Duplica serie_mensual con campo grupo A/B, usa TS Model Factory por grupo y TS Forecast Factory con horizonte 3.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Tres pronósticos por cada grupo que se ajuste correctamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
