// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/definicion",
    "remember": "Un dashboard consume resultados; las reglas de negocio deben ser consistentes.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/definicion/1",
        "title": "Crear el indicador de ventas completadas",
        "language": "sql",
        "code": "SELECT SUM(amount) AS ventas FROM orders WHERE status='completed';",
        "hint": "",
        "textOutput": "950.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/sql-warehouses-y-sql-editor",
    "remember": "Selecciona el warehouse antes de ejecutar.",
    "note": "Configura el parámetro de texto en el editor compatible.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/sql-warehouses-y-sql-editor/1",
        "title": "Guardar una consulta parametrizada",
        "language": "sql",
        "code": "SELECT COUNT(*) AS n FROM orders WHERE status = :estado;",
        "hint": "",
        "textOutput": "Con estado=completed, n=6; con cancelled, n=2.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/dashboards-datasets-y-filtros",
    "remember": "Comprueba que un filtro afecte a las visualizaciones previstas.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/dashboards-datasets-y-filtros/1",
        "title": "Crear un gráfico por estado",
        "code": "",
        "steps": [
          "Crea un AI/BI dashboard y un dataset con `SELECT status,COUNT(*) AS n FROM orders GROUP BY status`.",
          "Añade un gráfico de barras con status y n.",
          "Añade un filtro de status conectado al dataset."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos barras: cancelled=2 y completed=6; al elegir completed solo queda la barra 6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/metric-views-y-kpis",
    "remember": "No dupliques la definición de ventas netas en cada dashboard.",
    "note": "Consulta la referencia de metric views para el YAML y la versión de especificación compatibles.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/metric-views-y-kpis/1",
        "title": "Definir una medida reutilizable",
        "code": "",
        "steps": [
          "En un esquema de laboratorio crea una metric view desde orders.",
          "Define status como dimensión y SUM(amount) como medida de importe.",
          "Consulta la medida agrupada por status en un entorno compatible."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Completed=950, cancelled=220, con una definición centralizada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/sql-alerts",
    "remember": "La condición debe corresponder al dato y periodo esperado.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/sql-alerts/1",
        "title": "Alertar si hay demasiadas cancelaciones",
        "code": "",
        "steps": [
          "Guarda `SELECT COUNT_IF(status='cancelled') AS n FROM orders`.",
          "Crea una alerta cuyo umbral sea n>1.",
          "Configura y prueba un destino autorizado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El conteo de 2 cumple la condición.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/genie-y-validacion-de-preguntas",
    "remember": "Una respuesta generada no sustituye la comprobación del resultado.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/genie-y-validacion-de-preguntas/1",
        "title": "Preguntar por ventas reales",
        "code": "",
        "steps": [
          "Crea un espacio Genie de prueba con orders.",
          "Define ventas como SUM(amount) solo para status completed.",
          "Pregunta cuánto se vendió y compara la consulta generada con el SQL de referencia."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El resultado de referencia es 950; si difiere, corrige instrucciones o lógica.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/publicacion-programacion-y-permisos",
    "remember": "Comprueba el acceso con la identidad del destinatario.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/publicacion-programacion-y-permisos/1",
        "title": "Publicar para un grupo de analistas",
        "code": "",
        "steps": [
          "Publica el dashboard de práctica.",
          "Concede acceso de visualización al grupo autorizado.",
          "Revisa credenciales y schedule según la configuración elegida."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El grupo puede ver el dashboard publicado dentro de los permisos previstos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/databricks-ai-bi/power-bi-tableau-excel-y-conectividad",
    "remember": "Usa el hostname y HTTP path del warehouse, no la URL de un notebook.",
    "examples": [
      {
        "id": "databricks/databricks-ai-bi/power-bi-tableau-excel-y-conectividad/1",
        "title": "Conectar un cliente BI",
        "code": "",
        "steps": [
          "Copia los detalles de conexión del warehouse autorizado.",
          "Configura el conector de Databricks con OAuth y los datos solicitados.",
          "Selecciona la tabla orders y valida el conteo."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El cliente puede obtener 8 filas si usa el dataset y permisos correctos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
