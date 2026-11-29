// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/procesamiento-dinamico/definicion",
    "remember": "Controla qué variaciones son válidas para evitar cambios silenciosos.",
    "examples": [
      {
        "id": "alteryx/procesamiento-dinamico/definicion/1",
        "title": "Seleccionar importes dinámicamente",
        "code": "",
        "steps": [
          "Text Input id=1, amount=100, tax=16. Dynamic Select por tipo numérico tras convertir los tres campos a Int32.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se conservan los 3 campos numéricos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/procesamiento-dinamico/dynamic-rename",
    "remember": "Valida que los nombres resultantes sean únicos.",
    "note": "Usa la variable de nombre de campo que ofrece el editor de tu versión.",
    "examples": [
      {
        "id": "alteryx/procesamiento-dinamico/dynamic-rename/1",
        "title": "Renombrar a minúsculas",
        "code": "",
        "steps": [
          "Text Input con encabezados ID y AMOUNT. Dynamic Rename en modo Formula con LowerCase([_CurrentField_]) si el editor muestra esa variable.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Encabezados id y amount.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/procesamiento-dinamico/dynamic-select",
    "remember": "Útil cuando el esquema incorpora columnas nuevas de la misma clase.",
    "examples": [
      {
        "id": "alteryx/procesamiento-dinamico/dynamic-select/1",
        "title": "Conservar números",
        "code": "",
        "steps": [
          "clientes con customer_id Int32, name y country V_WString, signup_date Date; Dynamic Select por tipo Int32.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Solo customer_id.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/procesamiento-dinamico/dynamic-replace",
    "remember": "Las reglas deben incluir campo objetivo, condición y valor/expresión de reemplazo según configuración.",
    "examples": [
      {
        "id": "alteryx/procesamiento-dinamico/dynamic-replace/1",
        "title": "Reclasificar código",
        "code": "",
        "steps": [
          "Text Input status=old; tabla de reglas con destino status, condición [status]=\"old\", reemplazo \"new\". Mapea campos en Dynamic Replace.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "status pasa a new si la regla está configurada correctamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
