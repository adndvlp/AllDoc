// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/definicion",
    "remember": "Mantén el dato original si la transformación puede perder información.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/definicion/1",
        "title": "Limpiar etiquetas",
        "code": "",
        "steps": [
          "Text Input con txt=\"  Mexico  \". Formula: Trim([txt]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Mexico sin espacios extremos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/uppercase-y-lowercase",
    "remember": "Facilitan comparar claves textuales.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/uppercase-y-lowercase/1",
        "title": "Normalizar emails",
        "code": "",
        "steps": [
          "En leads crea email_norm con LowerCase(Trim([email])).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Los registros 1, 2 y 3 tienen ana@example.com.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/left-right-y-substring",
    "remember": "El segundo argumento de Substring es el índice inicial.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/left-right-y-substring/1",
        "title": "Extraer prefijo",
        "code": "",
        "steps": [
          "Formula sobre Text Input code=\"MX-123\": Left([code], 2), Right([code], 3) y Substring([code], 3, 3) en campos separados.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "MX, 123 y 123.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/replace-y-length",
    "remember": "Replace no interpreta una expresión regular.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/replace-y-length/1",
        "title": "Cambiar separador",
        "code": "",
        "steps": [
          "Formula sobre code=\"MX-123\": Replace([code], \"-\", \"_\") y Length([code]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "MX_123 y 6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/concatenacion",
    "remember": "No confundas suma numérica con unión de texto.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/concatenacion/1",
        "title": "Crear etiqueta",
        "code": "",
        "steps": [
          "Formula en clientes: [name] + \"-\" + ToString([customer_id]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Ana-1 para customer_id 1.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/regex-en-expresiones",
    "remember": "Una expresión regular describe un patrón, no texto literal necesariamente.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/regex-en-expresiones/1",
        "title": "Extraer dígitos",
        "code": "",
        "steps": [
          "Text Input code=\"MX-123\". Formula: REGEX_Replace([code], \"[^0-9]\", \"\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "123 como texto.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/contains-startswith-y-endswith",
    "remember": "La coincidencia puede depender de la opción de sensibilidad a mayúsculas.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/contains-startswith-y-endswith/1",
        "title": "Comprobar una clave",
        "code": "",
        "steps": [
          "Text Input code=MX-123; Formula Bool con Contains([code],\"-\") y EndsWith([code],\"123\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "True y True.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/funciones-de-texto/regex-match-y-regex-countmatches",
    "remember": "Usa anclas para exigir coincidencia del texto completo.",
    "examples": [
      {
        "id": "alteryx/funciones-de-texto/regex-match-y-regex-countmatches/1",
        "title": "Validar código",
        "code": "",
        "steps": [
          "Text Input code=MX-123; Formula con REGEX_Match([code],\"^[A-Z]{2}-[0-9]{3}$\") y REGEX_CountMatches([code],\"[0-9]\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "True y 3.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
