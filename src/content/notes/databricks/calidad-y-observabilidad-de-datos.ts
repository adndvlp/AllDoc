// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/definicion",
    "remember": "Una consulta exitosa no demuestra que los datos sean correctos.",
    "examples": [
      {
        "id": "databricks/calidad-y-observabilidad-de-datos/definicion/1",
        "title": "Comprobar calidad de identificadores",
        "language": "sql",
        "code": "SELECT COUNT(*) AS filas,COUNT(DISTINCT order_id) AS ids,COUNT_IF(order_id IS NULL) AS nulos FROM orders;",
        "hint": "",
        "textOutput": "filas=8, ids=8, nulos=0.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/completitud-unicidad-validez-y-consistencia",
    "remember": "Define qué campos deben ser obligatorios; no todos los NULL son errores.",
    "examples": [
      {
        "id": "databricks/calidad-y-observabilidad-de-datos/completitud-unicidad-validez-y-consistencia/1",
        "title": "Medir calidad de clientes",
        "language": "sql",
        "code": "SELECT COUNT(*) AS filas,COUNT_IF(country IS NULL) AS sin_pais,COUNT(DISTINCT customer_id) AS ids FROM customers;",
        "hint": "",
        "textOutput": "5 filas, 1 sin país, 5 IDs distintos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/constraints-y-quarantine-tables",
    "remember": "Las PK/FK informativas de Unity Catalog no sustituyen pruebas de unicidad.",
    "examples": [
      {
        "id": "databricks/calidad-y-observabilidad-de-datos/constraints-y-quarantine-tables/1",
        "title": "Separar un registro inválido",
        "language": "sql",
        "code": "SELECT * FROM VALUES (1,100),(2,-5) AS x(id,amount) WHERE amount<0;",
        "hint": "",
        "textOutput": "(2,-5); puede persistirse en una tabla de cuarentena de laboratorio.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/freshness-profiling-y-drift",
    "remember": "Una anomalía requiere contexto antes de clasificarse como error.",
    "note": "La fecha fija simula una evaluación reproducible; en producción usarías una fecha de referencia acordada.",
    "examples": [
      {
        "id": "databricks/calidad-y-observabilidad-de-datos/freshness-profiling-y-drift/1",
        "title": "Medir la última fecha de pedidos",
        "language": "sql",
        "code": "SELECT MAX(order_date) AS ultimo,DATEDIFF(DATE'2026-09-12',MAX(order_date)) AS atraso FROM orders;",
        "hint": "",
        "textOutput": "ultimo=2026-09-10, atraso=2 días.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/calidad-y-observabilidad-de-datos/data-contracts-sla-y-slo",
    "remember": "Una métrica debe tener ventana, unidad y umbral explícitos.",
    "examples": [
      {
        "id": "databricks/calidad-y-observabilidad-de-datos/data-contracts-sla-y-slo/1",
        "title": "Establecer un objetivo de frescura",
        "code": "",
        "steps": [
          "Define que pedidos Silver debe actualizarse cada día antes de las 07:00.",
          "Mide el último commit o marcador de ingesta confirmado.",
          "Emite una alerta si el retraso excede el umbral acordado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El incumplimiento queda registrado con responsable y hora de detección.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
