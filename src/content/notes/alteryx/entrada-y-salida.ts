// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/definicion",
    "remember": "Comprueba esquema y cantidad de filas al importar.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/definicion/1",
        "title": "Leer clientes",
        "code": "",
        "steps": [
          "Crea un archivo clientes.csv con los datos compartidos. Con Input Data selecciona el CSV y configura encabezados.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas, con customer_id, name, country y signup_date.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/text-input",
    "remember": "Útil para pruebas y catálogos pequeños.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/text-input/1",
        "title": "Crear estados",
        "code": "",
        "steps": [
          "Escribe status en la primera columna y dos filas: completed y cancelled.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una tabla de 2 filas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/input-data",
    "remember": "El tipo inferido puede requerir corrección.",
    "note": "Requiere crear el XLSX; CSV también funciona con su propio lector.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/input-data/1",
        "title": "Leer Excel",
        "code": "",
        "steps": [
          "Pega clientes en una hoja Clientes de un XLSX. Selecciona esa hoja en Input Data.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas con encabezados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/output-data",
    "remember": "Revisa si la opción sobrescribe, añade o actualiza.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/output-data/1",
        "title": "Exportar clientes",
        "code": "",
        "steps": [
          "Conecta clientes a Output Data, selecciona un CSV nuevo en una carpeta de pruebas y activa encabezados.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El archivo contiene 6 filas de datos más encabezados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/browse-y-results",
    "remember": "Inspecciona antes de exportar.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/browse-y-results/1",
        "title": "Revisar campos",
        "code": "",
        "steps": [
          "Conecta Browse a pedidos y ejecuta.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se ven 8 pedidos; amount es numérico si se aplicó Select según el esquema.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/directory-y-archivos-multiples",
    "remember": "Listar rutas no equivale a importar filas.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/directory-y-archivos-multiples/1",
        "title": "Listar CSV",
        "code": "",
        "steps": [
          "Crea una carpeta con clientes.csv y pedidos.csv. Configura Directory con *.csv sin subdirectorios.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 rutas de archivos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/dynamic-input",
    "remember": "La plantilla debe ser compatible con los archivos.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/dynamic-input/1",
        "title": "Unir meses de ventas",
        "code": "",
        "steps": [
          "Divide pedidos en agosto (3 filas) y septiembre (5 filas), guarda ambos CSV con igual esquema. Directory → Dynamic Input, plantilla agosto.csv, reemplaza la ruta por FullPath.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas de pedidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/entrada-y-salida/conexiones-sql-y-odbc",
    "remember": "Configura driver, acceso y tipos antes de ejecutar.",
    "note": "Requiere base y driver compatibles; no guardar contraseñas en el workflow.",
    "examples": [
      {
        "id": "alteryx/entrada-y-salida/conexiones-sql-y-odbc/1",
        "title": "Consultar pedidos",
        "code": "",
        "steps": [
          "En una base de prueba crea pedidos con el esquema compartido. Conecta mediante un driver compatible y usa SELECT order_id, amount FROM pedidos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas con dos columnas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
