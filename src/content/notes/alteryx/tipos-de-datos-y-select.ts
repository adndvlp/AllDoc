// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/definicion",
    "remember": "Un campo es una columna; el tipo determina las operaciones disponibles.",
    "examples": [
      {
        "id": "alteryx/tipos-de-datos-y-select/definicion/1",
        "title": "Seleccionar campos",
        "code": "",
        "steps": [
          "En clientes, deja marcados customer_id y name.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas con esas dos columnas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/renombrar-y-reordenar",
    "remember": "Renombrar no crea una segunda columna.",
    "examples": [
      {
        "id": "alteryx/tipos-de-datos-y-select/renombrar-y-reordenar/1",
        "title": "Preparar un catálogo",
        "code": "",
        "steps": [
          "En clientes renombra name a customer_name y coloca esa columna antes de customer_id.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas, encabezados customer_name y customer_id si dejas solo ambos campos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/tipos-y-tamanos",
    "remember": "Un tamaño de texto insuficiente puede truncar valores.",
    "note": "Para texto Unicode usa tipos W cuando corresponda.",
    "examples": [
      {
        "id": "alteryx/tipos-de-datos-y-select/tipos-y-tamanos/1",
        "title": "Convertir importes",
        "code": "",
        "steps": [
          "En pedidos asigna Int32 a order_id y Fixed Decimal con tamaño 12.2 a amount.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El pedido 101 conserva 100.00 como decimal.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/date-datetime-time-y-bool",
    "remember": "Texto con apariencia de fecha no es necesariamente Date.",
    "examples": [
      {
        "id": "alteryx/tipos-de-datos-y-select/date-datetime-time-y-bool/1",
        "title": "Tipar fechas",
        "code": "",
        "steps": [
          "En Select convierte order_date ISO a Date y crea en Formula un Bool llamado completed_flag con [status] = \"completed\".",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Pedido 101: 2026-08-01 y True.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/tipos-de-datos-y-select/auto-field",
    "remember": "Un identificador con ceros iniciales debe permanecer como texto.",
    "note": "No lo apliques sin revisar identificadores y datos futuros.",
    "examples": [
      {
        "id": "alteryx/tipos-de-datos-y-select/auto-field/1",
        "title": "Reducir tipos",
        "code": "",
        "steps": [
          "Text Input con texto code: 1,2,3; conecta Auto Field.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El campo se convierte a un tipo numérico adecuado según los datos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
