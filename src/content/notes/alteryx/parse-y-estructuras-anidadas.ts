// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/definicion",
    "remember": "Define el formato de origen antes de dividir o convertir.",
    "examples": [
      {
        "id": "alteryx/parse-y-estructuras-anidadas/definicion/1",
        "title": "Separar una clave",
        "code": "",
        "steps": [
          "Text Input code=MX-123; Text To Columns, delimitador -, 2 columnas.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "MX y 123.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/text-to-columns",
    "remember": "En modo filas aumenta la cantidad de registros.",
    "examples": [
      {
        "id": "alteryx/parse-y-estructuras-anidadas/text-to-columns/1",
        "title": "Expandir productos",
        "code": "",
        "steps": [
          "Text Input tags=Mouse,Laptop; Text To Columns con coma y Split to Rows.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 filas: Mouse y Laptop.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/regex-tool",
    "remember": "Los grupos entre paréntesis permiten extraer partes.",
    "examples": [
      {
        "id": "alteryx/parse-y-estructuras-anidadas/regex-tool/1",
        "title": "Separar código",
        "code": "",
        "steps": [
          "Text Input code=MX-123; RegEx modo Parse con ^([A-Z]+)-([0-9]+)$ y dos campos de salida.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "MX y 123.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/datetime-tool",
    "remember": "El patrón debe coincidir con la entrada.",
    "examples": [
      {
        "id": "alteryx/parse-y-estructuras-anidadas/datetime-tool/1",
        "title": "Leer fecha regional",
        "code": "",
        "steps": [
          "Text Input txt=15/09/2026; DateTime, String to Date/Time, formato dd/MM/yyyy según selector.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Fecha 2026-09-15 (con hora si corresponde).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/json-parse-y-json-build",
    "remember": "Distingue ruta, valor y tipo; JSON Build puede estar en Laboratory.",
    "examples": [
      {
        "id": "alteryx/parse-y-estructuras-anidadas/json-parse-y-json-build/1",
        "title": "Leer respuesta",
        "code": "",
        "steps": [
          "Text Input payload con {\"order_id\":101,\"amount\":100}; JSON Parse sobre payload.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Rutas order_id y amount con valores 101 y 100 en las columnas de valor correspondientes.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/parse-y-estructuras-anidadas/xml-parse",
    "remember": "Selecciona el nodo que representa cada registro.",
    "note": "Comprueba opciones de elementos hijos según la versión.",
    "examples": [
      {
        "id": "alteryx/parse-y-estructuras-anidadas/xml-parse/1",
        "title": "Leer XML sencillo",
        "code": "",
        "steps": [
          "Text Input xml con <order><id>101</id><amount>100</amount></order>; XML Parse, nodo order y salida de campos hijos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Campos hijos id=101 y amount=100.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
