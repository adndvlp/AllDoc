// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/definicion",
    "remember": "Separa origen, reglas de transformación y destino.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/definicion/1",
        "title": "Construir una tabla Silver sencilla",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_silver AS SELECT * FROM orders WHERE amount>=0 AND order_id IS NOT NULL;\nSELECT COUNT(*) FROM lab_silver;",
        "hint": "",
        "textOutput": "8 pedidos válidos en la copia.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/extraccion-de-apis-y-bases-de-datos",
    "remember": "Una extracción parcial no equivale a un dataset completo.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/extraccion-de-apis-y-bases-de-datos/1",
        "title": "Extraer pedidos paginados",
        "code": "",
        "steps": [
          "Solicita la primera página de una API de prueba de pedidos.",
          "Sigue el cursor hasta que no exista página siguiente.",
          "Persiste los registros y el cursor de avance en Bronze."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El destino contiene todas las páginas recibidas sin exponer el token.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/limpieza-validacion-y-enriquecimiento",
    "remember": "Valida el grano antes y después de un JOIN.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/limpieza-validacion-y-enriquecimiento/1",
        "title": "Enriquecer pedidos con país",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_enriched AS SELECT o.*, c.country FROM orders o LEFT JOIN customers c USING(customer_id);\nSELECT COUNT(*) FROM lab_enriched;",
        "hint": "",
        "textOutput": "8, porque customers tiene una fila por customer_id en el dataset.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/append-overwrite-y-merge",
    "remember": "Append puede duplicar un lote reintentado.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/append-overwrite-y-merge/1",
        "title": "Recalcular una tabla Gold",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_gold AS SELECT customer_id,SUM(amount) AS ventas FROM orders WHERE status='completed' GROUP BY customer_id;\nSELECT * FROM lab_gold ORDER BY customer_id;",
        "hint": "",
        "textOutput": "(1,300),(2,450),(3,100),(4,100).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/fact-tables-dimensions-y-star-schema",
    "remember": "No mezcles grano de pedido y grano de línea al sumar un monto.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/fact-tables-dimensions-y-star-schema/1",
        "title": "Calcular ventas por país sin duplicar pedidos",
        "language": "sql",
        "code": "SELECT c.country,SUM(o.amount) AS ventas FROM orders o JOIN customers c USING(customer_id) WHERE o.status='completed' GROUP BY c.country ORDER BY c.country;",
        "hint": "",
        "textOutput": "MX=750, US=200.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/scd-type-1-y-type-2",
    "remember": "SCD2 necesita identificar la versión vigente y evitar solapamientos.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/scd-type-1-y-type-2/1",
        "title": "Representar un cambio de país",
        "code": "",
        "steps": [
          "El cliente 1 tiene MX vigente desde 2026-01-01.",
          "El 2026-10-01 cambia a US.",
          "En SCD1 actualiza a US; en SCD2 cierra la vigencia de MX en 2026-10-01 y crea una fila US desde ese día."
        ],
        "external": true,
        "hint": "",
        "textOutput": "SCD1 conserva una fila; SCD2 dos, con intervalos de vigencia no solapados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/etl-y-elt/watermark-de-ingesta-backfill-y-reprocesamiento",
    "remember": "No avances la marca hasta confirmar la escritura.",
    "note": "Una marca de ingesta no es el watermark de tiempo de evento de Spark.",
    "examples": [
      {
        "id": "databricks/etl-y-elt/watermark-de-ingesta-backfill-y-reprocesamiento/1",
        "title": "Reprocesar agosto sin afectar septiembre",
        "code": "",
        "steps": [
          "Identifica el intervalo [2026-08-01, 2026-09-01).",
          "Recalcula únicamente esos pedidos desde la fuente conservada.",
          "Reemplaza el intervalo de destino mediante operación selectiva compatible."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Agosto queda actualizado sin añadir duplicados ni alterar septiembre.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
