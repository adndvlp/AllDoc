// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/definicion",
    "remember": "La correlación no establece causalidad.",
    "note": "Herramientas predictivas clásicas pueden requerir instalación adicional y licencia.",
    "examples": [
      {
        "id": "alteryx/estadistica-y-exploracion/definicion/1",
        "title": "Explorar importes",
        "code": "",
        "steps": [
          "Usa Histogram o Distribution Analysis sobre amount de pedidos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Representación de los 8 importes entre 50 y 400.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/distribuciones-y-graficos",
    "remember": "El gráfico depende de intervalos y configuración.",
    "examples": [
      {
        "id": "alteryx/estadistica-y-exploracion/distribuciones-y-graficos/1",
        "title": "Frecuencia de estados",
        "code": "",
        "steps": [
          "Frequency Table sobre status.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "completed 6 (75%) y cancelled 2 (25%).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/association-analysis-y-correlacion",
    "remember": "El signo indica dirección, no causalidad.",
    "examples": [
      {
        "id": "alteryx/estadistica-y-exploracion/association-analysis-y-correlacion/1",
        "title": "Correlación perfecta",
        "code": "",
        "steps": [
          "Text Input x,y: 1,2;2,4;3,6;4,8. Pearson Correlation entre x e y.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Correlación +1.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/estadistica-y-exploracion/contingency-table-y-test-of-means",
    "remember": "Una muestra pequeña no justifica inferencia robusta.",
    "examples": [
      {
        "id": "alteryx/estadistica-y-exploracion/contingency-table-y-test-of-means/1",
        "title": "Cruzar estado por país",
        "code": "",
        "steps": [
          "Join clientes/pedidos; Contingency Table country y status.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Mexico 3 completed/1 cancelled; Spain 1/1; USA 2/0.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
