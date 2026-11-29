// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/null-y-limpieza/definicion",
    "remember": "Comprueba nulos de forma explícita.",
    "examples": [
      {
        "id": "alteryx/null-y-limpieza/definicion/1",
        "title": "Detectar datos faltantes",
        "code": "",
        "steps": [
          "En clientes Filter con IsNull([country]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T: Diego; F: los otros 5 clientes.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/null-y-limpieza/isempty-e-isnull",
    "remember": "Los espacios no son una cadena vacía hasta limpiarlos.",
    "note": "Asegúrate de que Text Input o Formula construya realmente un vacío distinto de Null.",
    "examples": [
      {
        "id": "alteryx/null-y-limpieza/isempty-e-isnull/1",
        "title": "Distinguir casos",
        "code": "",
        "steps": [
          "Text Input con tres valores: Null real, cadena vacía y texto \" \". Formula IsNull([txt]) e IsEmpty([txt]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Null: True/True; vacío: False/True; espacio: False/False.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/null-y-limpieza/reemplazar-nulos",
    "remember": "No reemplaces todos los nulos por cero si el dato es desconocido.",
    "examples": [
      {
        "id": "alteryx/null-y-limpieza/reemplazar-nulos/1",
        "title": "Completar país",
        "code": "",
        "steps": [
          "Formula: IF IsNull([country]) THEN \"Unknown\" ELSE [country] ENDIF.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Diego pasa a Unknown; los demás no cambian.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/null-y-limpieza/data-cleansing-y-data-cleanse-pro",
    "remember": "Revisa las opciones activadas, no todas las limpiezas son deseables.",
    "note": "Las opciones y disponibilidad dependen de la versión y edición.",
    "examples": [
      {
        "id": "alteryx/null-y-limpieza/data-cleansing-y-data-cleanse-pro/1",
        "title": "Limpiar emails",
        "code": "",
        "steps": [
          "En leads selecciona email y activa limpieza de espacios extremos y cambio a minúsculas en la herramienta disponible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Registro 2 pasa a ana@example.com.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/null-y-limpieza/imputation",
    "remember": "No confundas un valor imputado con una observación real.",
    "examples": [
      {
        "id": "alteryx/null-y-limpieza/imputation/1",
        "title": "Imputar importe",
        "code": "",
        "steps": [
          "Text Input con x=10, Null, 30 como Double. Imputation con media para x.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "10,20,30 en el campo imputado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
