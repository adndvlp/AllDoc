// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/transformacion-de-forma/definicion",
    "remember": "Define el identificador y el significado de cada fila de salida.",
    "examples": [
      {
        "id": "alteryx/transformacion-de-forma/definicion/1",
        "title": "Pasar de largo a ancho",
        "code": "",
        "steps": [
          "Text Input id,metric,value: 1,ventas,100; 1,costos,60. Cross Tab por id, encabezados metric, valores value, Sum.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "id=1, ventas=100, costos=60.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/transformacion-de-forma/transpose",
    "remember": "Una fila con dos medidas se convierte en dos registros.",
    "examples": [
      {
        "id": "alteryx/transformacion-de-forma/transpose/1",
        "title": "Normalizar indicadores",
        "code": "",
        "steps": [
          "Text Input id=1, ventas=100, costos=60. Transpose: Key=id, Data=ventas,costos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "1/ventas/100 y 1/costos/60.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/transformacion-de-forma/cross-tab",
    "remember": "Si hay varias filas para una celda, configura una agregación apropiada.",
    "examples": [
      {
        "id": "alteryx/transformacion-de-forma/cross-tab/1",
        "title": "Comparar países por estado",
        "code": "",
        "steps": [
          "Join clientes/pedidos, Cross Tab Group By country, encabezados status, valores amount, Sum.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Mexico completed=600 y cancelled=250; Spain completed=150 y cancelled=50; USA completed=750 (sin cancelación).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/transformacion-de-forma/arrange-y-make-columns",
    "remember": "Úsalos para adaptar layouts, no para inventar relaciones.",
    "examples": [
      {
        "id": "alteryx/transformacion-de-forma/arrange-y-make-columns/1",
        "title": "Distribuir una lista",
        "code": "",
        "steps": [
          "Text Input item=A,B,C,D; Make Columns con 2 columnas y orden horizontal.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos filas de dos elementos: A/B y C/D, según orientación elegida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
