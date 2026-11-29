// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/workflows-y-entorno/definicion",
    "remember": "Cada conexión transporta datos o señales según su tipo.",
    "examples": [
      {
        "id": "alteryx/workflows-y-entorno/definicion/1",
        "title": "Construir un flujo mínimo",
        "code": "",
        "steps": [
          "Arrastra Text Input, introduce la tabla clientes y conecta Browse. Pulsa Run.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Browse muestra los 6 clientes de la tabla compartida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/workflows-y-entorno/interfaz-y-anchors",
    "remember": "Lee los datos de cada anchor, no solo el resultado final.",
    "examples": [
      {
        "id": "alteryx/workflows-y-entorno/interfaz-y-anchors/1",
        "title": "Inspeccionar una rama",
        "code": "",
        "steps": [
          "Selecciona Text Input y luego su anchor de salida. Ejecuta el flujo.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Results permite revisar los 6 registros y sus campos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/workflows-y-entorno/archivos-de-alteryx",
    "remember": "Un workflow no es un archivo de datos.",
    "examples": [
      {
        "id": "alteryx/workflows-y-entorno/archivos-de-alteryx/1",
        "title": "Guardar un flujo",
        "code": "",
        "steps": [
          "Guarda el flujo de clientes como clientes.yxmd. Con Output Data escribe clientes.yxdb en una carpeta de práctica.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Quedan dos archivos distintos: proceso y datos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/workflows-y-entorno/etl-elt-y-data-blending",
    "remember": "El lugar del procesamiento distingue ETL de ELT.",
    "examples": [
      {
        "id": "alteryx/workflows-y-entorno/etl-elt-y-data-blending/1",
        "title": "Preparar ventas",
        "code": "",
        "steps": [
          "Conecta pedidos a Filter para completed y Summarize para sumar amount; después Output Data a un CSV.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El CSV contiene una fila con 1500 de ventas completadas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/workflows-y-entorno/documentacion-y-contenedores",
    "remember": "Agrupar visualmente no cambia las filas.",
    "examples": [
      {
        "id": "alteryx/workflows-y-entorno/documentacion-y-contenedores/1",
        "title": "Documentar limpieza",
        "code": "",
        "steps": [
          "Agrupa Text Input y Select en Tool Container llamado Preparación; añade Comment con su propósito.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El flujo queda identificado y sigue produciendo los mismos registros.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
