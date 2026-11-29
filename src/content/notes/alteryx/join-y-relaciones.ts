// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/definicion",
    "remember": "J es la salida de coincidencias; L y R conservan únicamente no emparejados.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/definicion/1",
        "title": "Unir clientes y pedidos",
        "code": "",
        "steps": [
          "clientes a L y pedidos a R, Join por customer_id.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "J:8 registros; L:Diego; R:0.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/join-por-varios-campos",
    "remember": "Comprueba tipos compatibles, normalización y unicidad.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/join-por-varios-campos/1",
        "title": "Cruzar metas",
        "code": "",
        "steps": [
          "Text Input A: country=Mexico, month=8, sales=600; B: Mexico,8,500 y Mexico,9,700. Join country y month.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "J: una fila con sales 600 y meta 500.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/left-right-y-full-outer-join",
    "remember": "LEFT usa J+L; RIGHT usa J+R; FULL usa J+L+R.",
    "note": "Alinea los campos de L/J y evita columnas duplicadas antes de Union.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/left-right-y-full-outer-join/1",
        "title": "Conservar todos los clientes",
        "code": "",
        "steps": [
          "Join clientes/pedidos por customer_id; prepara nombres comunes de salida con Select y conecta L y J a Union por nombre.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "9 filas: 8 pedidos y Diego con order_id nulo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/anti-join",
    "remember": "No es necesario buscar Null en una columna que admite nulos.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/anti-join/1",
        "title": "Detectar clientes sin pedidos",
        "code": "",
        "steps": [
          "Usa anchor L de Join clientes/pedidos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Diego.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/cardinalidad-y-multiplicacion-de-filas",
    "remember": "No sumes un total de pedido repetido por sus líneas.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/cardinalidad-y-multiplicacion-de-filas/1",
        "title": "Detectar doble conteo",
        "code": "",
        "steps": [
          "Join pedidos e items por order_id. Compara Count Records antes y después.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 pedidos frente a 10 líneas; los pedidos 102 y 106 aparecen dos veces.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/self-join",
    "remember": "Identifica el significado de cada copia.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/self-join/1",
        "title": "Buscar pedidos del mismo cliente",
        "code": "",
        "steps": [
          "Duplica pedidos y Join por customer_id; Filter para left order_id menor que right order_id.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Pares 101/102, 103/104, 106/108.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/join-y-relaciones/join-multiple",
    "remember": "Normaliza claves y revisa si conserva no coincidencias o solo coincidencias, según configuración.",
    "examples": [
      {
        "id": "alteryx/join-y-relaciones/join-multiple/1",
        "title": "Cruzar tres fuentes",
        "code": "",
        "steps": [
          "Text Input A: id=1, name=Ana; B: id=1, ventas=300; C: id=1, meta=250. Join Multiple por id y conserva coincidencias de todas las entradas.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila con Ana, ventas 300, meta 250.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
