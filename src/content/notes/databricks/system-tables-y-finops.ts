// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/system-tables-y-finops/definicion",
    "remember": "El acceso depende de permisos y disponibilidad de cada tabla.",
    "examples": [
      {
        "id": "databricks/system-tables-y-finops/definicion/1",
        "title": "Explorar los esquemas del sistema",
        "language": "sql",
        "code": "SHOW SCHEMAS IN system;",
        "hint": "",
        "textOutput": "Lista de esquemas de sistema visibles; no se garantiza acceso a todos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/system-tables-y-finops/billing-usage-y-list-prices",
    "remember": "Consumo DBU no es costo monetario ni incluye necesariamente infraestructura externa.",
    "note": "Para estimar precio de lista cruza SKU, cloud, unidad y vigencia; descuentos reales pueden diferir.",
    "examples": [
      {
        "id": "databricks/system-tables-y-finops/billing-usage-y-list-prices/1",
        "title": "Resumir consumo por SKU",
        "language": "sql",
        "code": "SELECT sku_name,usage_unit,SUM(usage_quantity) AS consumo FROM system.billing.usage\nWHERE usage_date>=CURRENT_DATE()-INTERVAL 7 DAYS GROUP BY sku_name,usage_unit ORDER BY consumo DESC;",
        "hint": "",
        "textOutput": "Filas de consumo por SKU y unidad del periodo; valores dependen de la cuenta.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/system-tables-y-finops/auditoria-query-history-y-lineage",
    "remember": "No concedas acceso de auditoría a quien no lo necesite.",
    "examples": [
      {
        "id": "databricks/system-tables-y-finops/auditoria-query-history-y-lineage/1",
        "title": "Inspeccionar metadatos de auditoría",
        "language": "sql",
        "code": "DESCRIBE system.access.audit;",
        "hint": "",
        "textOutput": "Columnas y tipos disponibles; requiere privilegios de lectura sobre el esquema y la tabla.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/system-tables-y-finops/historial-de-compute-y-lakeflow-jobs",
    "remember": "No todas las tablas tienen la misma retención o alcance regional.",
    "examples": [
      {
        "id": "databricks/system-tables-y-finops/historial-de-compute-y-lakeflow-jobs/1",
        "title": "Encontrar las tablas de historial de jobs",
        "language": "sql",
        "code": "SHOW TABLES IN system.lakeflow;",
        "hint": "",
        "textOutput": "Lista de tablas visibles, como timelines de ejecución cuando están disponibles.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/system-tables-y-finops/budgets-tags-chargeback-y-showback",
    "remember": "Una alerta de presupuesto no equivale necesariamente a un límite de gasto.",
    "examples": [
      {
        "id": "databricks/system-tables-y-finops/budgets-tags-chargeback-y-showback/1",
        "title": "Atribuir consumo a un proyecto",
        "code": "",
        "steps": [
          "Aplica una etiqueta de costo a recursos compatibles del proyecto.",
          "Agrupa el uso facturable por etiqueta y SKU.",
          "Compara con el presupuesto y revisa recursos no etiquetados."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se produce un reporte de atribución y se identifican costos sin asignar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
