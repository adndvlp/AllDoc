// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/definicion",
    "remember": "No asumas que todas las funciones están disponibles en todos los entornos.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/definicion/1",
        "title": "Calcular un resumen estadístico",
        "language": "sql",
        "code": "SELECT MIN(amount),MAX(amount),AVG(amount) FROM orders;",
        "hint": "",
        "textOutput": "70.00, 300.00, 146.25.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/geoespacial-geometry-geography-st-y-h3",
    "remember": "No interpretes grados como metros.",
    "note": "Verifica disponibilidad de H3 y de los tipos GEOMETRY/GEOGRAPHY por separado; longitud va antes de latitud.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/geoespacial-geometry-geography-st-y-h3/1",
        "title": "Obtener el índice H3 de un punto",
        "language": "sql",
        "code": "SELECT h3_longlatash3(-99.1332,19.4326,8) AS celda;",
        "hint": "",
        "textOutput": "Un entero H3 de resolución 8 para esas coordenadas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/series-temporales-y-resampling",
    "remember": "Un día sin fila no equivale a ventas de cero sin una regla explícita.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/series-temporales-y-resampling/1",
        "title": "Comparar ventas mensuales",
        "language": "sql",
        "code": "WITH m AS (SELECT date_trunc('MONTH',order_date) AS mes,SUM(amount) AS ventas FROM orders WHERE status='completed' GROUP BY 1)\nSELECT mes,ventas,ventas-LAG(ventas) OVER(ORDER BY mes) AS cambio FROM m ORDER BY mes;",
        "hint": "",
        "textOutput": "Agosto 300, cambio NULL; septiembre 650, cambio 350.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/estadistica-y-percentiles",
    "remember": "Distingue muestra y población cuando uses desviación estándar.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/estadistica-y-percentiles/1",
        "title": "Calcular mediana exacta",
        "language": "sql",
        "code": "SELECT percentile(amount,0.5) AS mediana FROM orders;",
        "hint": "",
        "textOutput": "125.00 (promedio de los valores centrales 100 y 150).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/cohortes-retencion-y-funnels",
    "remember": "Cada paso necesita población y denominador explícitos.",
    "note": "Para retención une estas cohortes con compras posteriores; no confundas pedidos con clientes.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/cohortes-retencion-y-funnels/1",
        "title": "Identificar primera compra y cohortes",
        "language": "sql",
        "code": "WITH primeras AS (SELECT customer_id,MIN(order_date) AS primera FROM orders WHERE status='completed' GROUP BY customer_id)\nSELECT date_format(primera,'yyyy-MM') AS cohorte,COUNT(*) AS clientes FROM primeras GROUP BY 1 ORDER BY 1;",
        "hint": "",
        "textOutput": "2026-08: 1; 2026-09: 3.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/datos-no-estructurados-y-ai-functions",
    "remember": "Valida salidas generadas y protege datos sensibles.",
    "note": "El resultado depende del documento, función, modelo y disponibilidad.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/datos-no-estructurados-y-ai-functions/1",
        "title": "Diseñar extracción de facturas",
        "code": "",
        "steps": [
          "Guarda PDFs de prueba sin datos sensibles en un volumen autorizado.",
          "Usa la función de análisis de documentos disponible para extraer campos.",
          "Compara importes extraídos con facturas conocidas y registra errores."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Tabla de resultados con referencia de archivo, campos extraídos y estado de validación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/tiempo-real-y-baja-latencia",
    "remember": "Mide latencia de extremo a extremo, no solo tiempo de SQL.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/tiempo-real-y-baja-latencia/1",
        "title": "Definir prueba de latencia",
        "code": "",
        "steps": [
          "Envía eventos con timestamp de origen a un flujo de prueba.",
          "Registra el instante en que son consultables en destino.",
          "Calcula la distribución de latencia y compara con el objetivo."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se obtiene una medición reproducible de retraso, sin asumir que un producto garantiza una latencia fija.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/retencion-por-cohorte",
    "remember": "Incluye en el denominador a todos los integrantes de la cohorte inicial.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/retencion-por-cohorte/1",
        "title": "Medir retención de agosto a septiembre",
        "language": "sql",
        "code": "WITH a AS (SELECT DISTINCT customer_id FROM orders WHERE status='completed' AND date_format(order_date,'yyyy-MM')='2026-08'),\ns AS (SELECT DISTINCT customer_id FROM orders WHERE status='completed' AND date_format(order_date,'yyyy-MM')='2026-09')\nSELECT COUNT(*) AS inicial,COUNT(s.customer_id) AS regreso,100.0*COUNT(s.customer_id)/COUNT(*) AS pct FROM a LEFT JOIN s USING(customer_id);",
        "hint": "La unión izquierda conserva a quienes compraron en agosto aunque no vuelvan en septiembre.",
        "textOutput": "inicial=1, regreso=0, pct=0.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/analisis-especializado/funnel-de-conversion",
    "remember": "Define el evento de entrada y la ventana antes de contar.",
    "examples": [
      {
        "id": "databricks/analisis-especializado/funnel-de-conversion/1",
        "title": "Medir el paso de clientes registrados a compradores",
        "language": "sql",
        "code": "SELECT COUNT(*) AS registrados,COUNT_IF(n>0) AS compradores FROM (SELECT c.customer_id,COUNT(o.order_id) AS n FROM customers c LEFT JOIN orders o ON c.customer_id=o.customer_id AND o.status='completed' GROUP BY c.customer_id);",
        "hint": "",
        "textOutput": "registrados=5, compradores=4; conversión=80%.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];
