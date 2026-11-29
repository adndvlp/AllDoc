// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/definicion",
    "remember": "Data Stream Out marca el paso hacia procesamiento local.",
    "note": "Requiere driver, permisos y motor compatible; el SQL generado depende del dialecto.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/definicion/1",
        "title": "Agregar en origen",
        "code": "",
        "steps": [
          "Carga pedidos en una base de prueba. Connect In-DB → Summarize In-DB sumando amount → Data Stream Out.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila con 1800.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/connect-in-db-y-browse-in-db",
    "remember": "Comprueba permisos y tamaño de muestra.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/connect-in-db-y-browse-in-db/1",
        "title": "Inspeccionar pedidos remotos",
        "code": "",
        "steps": [
          "Conecta a la tabla pedidos compartida en una base compatible y configura Browse In-DB para al menos 8 filas.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se pueden inspeccionar los 8 pedidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/filter-select-y-formula-in-db",
    "remember": "La sintaxis SQL del motor no es la sintaxis de Formula local.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/filter-select-y-formula-in-db/1",
        "title": "Calcular impuesto",
        "code": "",
        "steps": [
          "Connect In-DB a pedidos → Filter In-DB status='completed' → Formula In-DB crea tax con amount*0.16 → Select In-DB order_id,tax.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101:16; 6 filas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/join-union-y-summarize-in-db",
    "remember": "Las entradas deben pertenecer a un entorno compatible; evita transferencias innecesarias.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/join-union-y-summarize-in-db/1",
        "title": "Ventas por país",
        "code": "",
        "steps": [
          "Conecta clientes y pedidos del mismo origen → Join In-DB por customer_id → Filter In-DB completed → Summarize In-DB por country y suma amount.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Mexico 600, Spain 150, USA 750.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/data-stream-in-y-out",
    "remember": "Controla permisos, tamaño y vida de las tablas de trabajo.",
    "note": "Requiere permisos de creación según configuración.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/data-stream-in-y-out/1",
        "title": "Cruzar tabla local",
        "code": "",
        "steps": [
          "Text Input customer_id=1 → Data Stream In usando conexión de prueba → Join In-DB con pedidos → Data Stream Out.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 pedidos (101 y 102).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/write-data-in-db",
    "remember": "Selecciona estrategia de escritura y evita sobrescribir producción.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/write-data-in-db/1",
        "title": "Guardar agregado",
        "code": "",
        "steps": [
          "Summarize In-DB por status y Count → Write Data In-DB a una tabla nueva resumen_prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 filas: completed 6, cancelled 2.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/dynamic-input-y-output-in-db",
    "remember": "Dynamic Output In-DB no es un escritor de tablas.",
    "note": "No expongas cadenas de conexión sensibles.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/dynamic-input-y-output-in-db/1",
        "title": "Inspeccionar SQL generado",
        "code": "",
        "steps": [
          "Connect In-DB pedidos → Filter In-DB completed → Dynamic Output In-DB, elige campo de consulta SQL.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se devuelve texto de la consulta construida, que incorpora el filtro.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/bases-de-datos-e-in-database/dcm-y-credenciales",
    "remember": "No incluyas secretos en fórmulas o comentarios.",
    "note": "Requiere permisos y driver.",
    "examples": [
      {
        "id": "alteryx/bases-de-datos-e-in-database/dcm-y-credenciales/1",
        "title": "Crear conexión reutilizable",
        "code": "",
        "steps": [
          "En DCM crea fuente de base de prueba, vincula credencial autorizada, selecciona la conexión desde Input Data.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La consulta de pedidos funciona sin contraseña escrita en el canvas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
