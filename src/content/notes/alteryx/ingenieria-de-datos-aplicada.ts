// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/definicion",
    "remember": "Estas son prácticas de ingeniería aplicadas a Alteryx, no herramientas individuales.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/definicion/1",
        "title": "Diseñar un pipeline pequeño",
        "code": "",
        "steps": [
          "Text Input pedidos → Select tipos → Filter válidos → Summarize por status → Output Data a tabla/archivo de prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 filas de resumen con conteos 6 y 2.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/full-refresh-incremental-y-cdc",
    "remember": "Una marca temporal por sí sola no detecta necesariamente borrados.",
    "note": "Para cambios tardíos o borrados usa clave y estrategia CDC compatible, no solo fecha de pedido.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/full-refresh-incremental-y-cdc/1",
        "title": "Cargar nuevos pedidos",
        "code": "",
        "steps": [
          "Destino inicial con agosto; fuente con todos los pedidos; Filter order_date >= 2026-09-01 y Union por nombre.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas tras incorporar 5 nuevas, si destino inicial tiene 3.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/idempotencia-y-upsert",
    "remember": "Repetir append sin deduplicación no es idempotente.",
    "note": "Si hay cambios de valor, define versión ganadora y utiliza estrategia de escritura compatible.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/idempotencia-y-upsert/1",
        "title": "Reprocesar un lote",
        "code": "",
        "steps": [
          "Union de pedidos completos y el mismo lote; Sort por order_id y Unique por order_id en un caso de duplicados idénticos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas únicas en vez de 16.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/schema-drift-y-data-contracts",
    "remember": "Detecta y reporta incompatibilidades antes de cargar.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/schema-drift-y-data-contracts/1",
        "title": "Detectar columna perdida",
        "code": "",
        "steps": [
          "Field Info de pedidos y Field Info de una copia sin status; Join por nombre de campo, inspecciona L del esquema esperado.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "status aparece como campo faltante.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/modelo-dimensional-y-scd",
    "remember": "Tipo 1 sobrescribe; tipo 2 conserva versiones con vigencia.",
    "note": "Ejemplo conceptual reproducible con Formula y Union; un destino real requiere estrategia transaccional.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/modelo-dimensional-y-scd/1",
        "title": "Conservar historial de región",
        "code": "",
        "steps": [
          "Text Input dimensión id=1,country=Mexico,from=2026-01-01,to=Null; cambio a Spain efectivo 2026-10-01. Cierra vigencia anterior al 2026-10-01 y añade nueva fila con fecha inicial 2026-10-01.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 versiones con intervalos sin solapamiento usando fin exclusivo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/lineage-auditoria-y-checkpoints",
    "remember": "Registra conteos y versión sin exponer información sensible.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/lineage-auditoria-y-checkpoints/1",
        "title": "Crear control de ejecución",
        "code": "",
        "steps": [
          "Count Records de pedidos, Formula añade run_id fijo de prueba y nombre de fuente, Output Data a log local.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila de auditoría con count=8 y run_id elegido.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/ingenieria-de-datos-aplicada/reintentos-orquestacion-y-ci-cd",
    "remember": "No reintentes indefinidamente ni repitas efectos no idempotentes.",
    "examples": [
      {
        "id": "alteryx/ingenieria-de-datos-aplicada/reintentos-orquestacion-y-ci-cd/1",
        "title": "Probar recuperación",
        "code": "",
        "steps": [
          "En ambiente de prueba configura una etapa que falla cuando no existe un archivo, registra el error, restaura el archivo y reejecuta desde el checkpoint autorizado.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Primera ejecución falla; segunda lee el archivo y produce resultado sin duplicados si el diseño es idempotente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
