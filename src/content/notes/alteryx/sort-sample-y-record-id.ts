// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/definicion",
    "remember": "Ordena antes de tomar primeros registros o calcular por posición.",
    "examples": [
      {
        "id": "alteryx/sort-sample-y-record-id/definicion/1",
        "title": "Top 2 pedidos",
        "code": "",
        "steps": [
          "Sort amount descendente y order_id ascendente; Sample First N Rows, N=2.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Pedidos 106 y 108.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/sort-por-varios-campos",
    "remember": "El segundo criterio no sustituye al primero.",
    "examples": [
      {
        "id": "alteryx/sort-sample-y-record-id/sort-por-varios-campos/1",
        "title": "Orden cronológico",
        "code": "",
        "steps": [
          "Sort por order_date ASC y order_id ASC.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101,102,103,104,105,106,107,108.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/sample-y-select-records",
    "remember": "La posición depende del orden previo.",
    "examples": [
      {
        "id": "alteryx/sort-sample-y-record-id/sample-y-select-records/1",
        "title": "Extraer filas concretas",
        "code": "",
        "steps": [
          "Sort pedidos por order_id; Select Records con rango 2-4.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "102,103,104.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/random-sample",
    "remember": "Fija semilla cuando esté disponible si necesitas reproducibilidad.",
    "examples": [
      {
        "id": "alteryx/sort-sample-y-record-id/random-sample/1",
        "title": "Muestrear pedidos",
        "code": "",
        "steps": [
          "Configura la herramienta para seleccionar 3 registros de pedidos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "3 registros; los IDs dependen de la muestra.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/record-id",
    "remember": "No es una clave de negocio estable si cambia el orden.",
    "examples": [
      {
        "id": "alteryx/sort-sample-y-record-id/record-id/1",
        "title": "Numerar clientes",
        "code": "",
        "steps": [
          "Sort customer_id ascendente; Record ID con inicio 1.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Ana tiene 1 y Diego 6 en el nuevo campo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/sort-sample-y-record-id/tile-y-multi-field-binning",
    "remember": "Un intervalo no es una categoría de negocio por sí solo.",
    "examples": [
      {
        "id": "alteryx/sort-sample-y-record-id/tile-y-multi-field-binning/1",
        "title": "Separar importes",
        "code": "",
        "steps": [
          "Sort amount ascendente; Tile con método de igual número de registros y 2 tiles sobre los 8 pedidos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos grupos de 4 filas, si no se agrupa por otro campo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
