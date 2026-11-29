// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/filter-y-logica/definicion",
    "remember": "Filtrar filas no elimina columnas.",
    "examples": [
      {
        "id": "alteryx/filter-y-logica/definicion/1",
        "title": "Seleccionar ventas completadas",
        "code": "",
        "steps": [
          "En pedidos usa Basic Filter: status = completed.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T contiene 6 pedidos (101,102,103,105,106,108); F contiene 104 y 107.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/filter-y-logica/operadores-y-condiciones",
    "remember": "Escribe texto entre comillas y nombres de campo entre corchetes.",
    "examples": [
      {
        "id": "alteryx/filter-y-logica/operadores-y-condiciones/1",
        "title": "Filtrar importes",
        "code": "",
        "steps": [
          "Custom Filter: [amount] >= 200.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T: 102,103,104,106,108.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/filter-y-logica/and-or-y-not",
    "remember": "Usa paréntesis para que la intención sea explícita.",
    "examples": [
      {
        "id": "alteryx/filter-y-logica/and-or-y-not/1",
        "title": "Seleccionar pedidos relevantes",
        "code": "",
        "steps": [
          "Custom Filter: [status] = \"completed\" AND ([amount] >= 200 OR [customer_id] = 3).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T: 102,103,105,106,108.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/filter-y-logica/rangos-y-listas",
    "remember": "Los extremos incluidos requieren >= y <=.",
    "examples": [
      {
        "id": "alteryx/filter-y-logica/rangos-y-listas/1",
        "title": "Filtrar un rango y varios clientes",
        "code": "",
        "steps": [
          "Custom Filter: [amount] >= 100 AND [amount] <= 300 AND [customer_id] IN (1, 2).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T: 101,102,103,104.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/filter-y-logica/patrones-de-texto",
    "remember": "Especifica si la comparación distingue mayúsculas.",
    "examples": [
      {
        "id": "alteryx/filter-y-logica/patrones-de-texto/1",
        "title": "Buscar inicial",
        "code": "",
        "steps": [
          "Custom Filter: StartsWith([name], \"A\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T: Ana.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
