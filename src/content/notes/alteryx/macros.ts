// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/macros/definicion",
    "remember": "Define entradas, salidas y parámetros como contrato.",
    "examples": [
      {
        "id": "alteryx/macros/definicion/1",
        "title": "Reutilizar limpieza",
        "code": "",
        "steps": [
          "Crea Macro Input con muestra de leads, Formula email_norm, Macro Output; configura Standard Macro y guarda. Inserta en un nuevo flujo con leads.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 registros con email_norm.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/macros/macro-input-y-macro-output",
    "remember": "Usa esquema de ejemplo representativo y conserva los campos necesarios.",
    "examples": [
      {
        "id": "alteryx/macros/macro-input-y-macro-output/1",
        "title": "Crear un puerto de entrada",
        "code": "",
        "steps": [
          "Construye una macro de una entrada y una salida que selecciona customer_id y name; inserta en flujo de clientes.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas, 2 columnas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/macros/control-parameter-y-action",
    "remember": "El parámetro modifica la configuración, no se convierte automáticamente en columna.",
    "note": "Revisa salida de esquema y opción de combinación.",
    "examples": [
      {
        "id": "alteryx/macros/control-parameter-y-action/1",
        "title": "Cambiar filtro por lote",
        "code": "",
        "steps": [
          "Crea una Batch Macro con clientes de entrada, Filter por country, Control Parameter y Action que reemplaza el valor literal del filtro; alimenta Mexico y USA.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos ejecuciones: Mexico 2 filas, USA 1 fila.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/macros/batch-macro",
    "remember": "El conjunto de datos de control determina cuántas veces corre.",
    "examples": [
      {
        "id": "alteryx/macros/batch-macro/1",
        "title": "Procesar países",
        "code": "",
        "steps": [
          "Usa la macro parametrizada de la ficha anterior con control Mexico,Spain,USA.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "3 ejecuciones con 5 clientes no nulos en total.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/macros/iterative-macro",
    "remember": "Define salida final, realimentación y límite máximo.",
    "note": "Requiere configurar anchors de iteración y límite superior a 3.",
    "examples": [
      {
        "id": "alteryx/macros/iterative-macro/1",
        "title": "Incrementar hasta tres",
        "code": "",
        "steps": [
          "Macro Input n=0; Formula n=[n]+1; Filter n<3; T a Macro Output de iteración, F a Macro Output final; configura iteración en Interface Designer.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Salida final n=3.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
