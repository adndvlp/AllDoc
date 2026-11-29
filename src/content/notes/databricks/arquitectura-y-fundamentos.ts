// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/definicion",
    "remember": "Los datos y el cómputo tienen ciclos de vida independientes.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/definicion/1",
        "title": "Identificar los componentes de una consulta",
        "code": "",
        "steps": [
          "Abre Catalog Explorer y localiza `orders`.",
          "Abre SQL Editor y selecciona un SQL Warehouse.",
          "Ejecuta `SELECT COUNT(*) FROM orders`."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El almacén ejecuta la consulta sobre la tabla registrada; el conteo del dataset es 8.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/data-lake-data-warehouse-y-lakehouse",
    "remember": "Lakehouse no significa simplemente guardar CSV.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/data-lake-data-warehouse-y-lakehouse/1",
        "title": "Elegir una arquitectura para ventas",
        "code": "",
        "steps": [
          "Conserva archivos de pedidos recibidos en almacenamiento de objetos.",
          "Registra una tabla Delta depurada.",
          "Consulta la tabla desde SQL."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Los archivos originales se conservan y la tabla analítica puede consultarse sin exportarla a otro warehouse.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/medallion-bronze-silver-y-gold",
    "remember": "Raw → limpio → consumo.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/medallion-bronze-silver-y-gold/1",
        "title": "Clasificar los datos de pedidos",
        "code": "",
        "steps": [
          "Bronze: conserva todos los eventos de origen, incluidos duplicados.",
          "Silver: valida `order_id`, fecha y monto; conserva una versión por pedido.",
          "Gold: agrega ventas completadas por país."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Tres conjuntos con granularidades y responsabilidades diferentes.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/batch-streaming-e-incremental",
    "remember": "Incremental no implica ejecución continua.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/batch-streaming-e-incremental/1",
        "title": "Elegir frecuencia de procesamiento",
        "code": "",
        "steps": [
          "Recibe un CSV de pedidos diario.",
          "Programa una ingesta incremental nocturna.",
          "Para eventos en tiempo real, usa una fuente de streaming y un checkpoint."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos alternativas: una ejecución diaria finita y una consulta que sigue recibiendo eventos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/apache-spark-driver-y-executors",
    "remember": "El driver coordina; los executors trabajan sobre particiones.",
    "note": "El número de stages y tasks depende del plan y el compute.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/apache-spark-driver-y-executors/1",
        "title": "Observar una acción de Spark",
        "language": "python",
        "code": "df = spark.table('orders')\nprint(df.count())",
        "hint": "",
        "textOutput": "8; en un compute que exponga Spark UI se pueden inspeccionar los jobs y tasks.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/control-plane-y-compute-plane",
    "remember": "No confundir el workspace con los recursos que ejecutan código.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/control-plane-y-compute-plane/1",
        "title": "Identificar el tipo de cómputo",
        "code": "",
        "steps": [
          "Abre Compute.",
          "Identifica un recurso clásico y, si está disponible, uno serverless.",
          "Revisa la documentación de arquitectura de tu proveedor."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Queda identificado quién administra la infraestructura y dónde se ejecutan las cargas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/almacenamiento-cloud-y-formatos",
    "remember": "Formato de archivo y formato de tabla no son lo mismo.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/almacenamiento-cloud-y-formatos/1",
        "title": "Elegir formato para consultas recurrentes",
        "code": "",
        "steps": [
          "Conserva el archivo CSV de entrada en un volumen.",
          "Lee el CSV con esquema explícito.",
          "Persiste los pedidos como tabla Delta."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La fuente CSV sigue disponible y la tabla Delta permite consultas y cambios transaccionales.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/workspace-notebooks-y-sql-warehouse",
    "remember": "Workspace no es sinónimo de catálogo ni de compute.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/workspace-notebooks-y-sql-warehouse/1",
        "title": "Abrir el entorno SQL",
        "code": "",
        "steps": [
          "Abre SQL Editor.",
          "Selecciona un warehouse disponible.",
          "Ejecuta `SELECT 1 AS prueba`."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila con `prueba = 1`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-y-fundamentos/compute-clasico-serverless-y-runtime",
    "remember": "Selecciona el compute según carga y compatibilidad.",
    "note": "No todas las APIs de Spark ni los modos de acceso están disponibles en serverless.",
    "examples": [
      {
        "id": "databricks/arquitectura-y-fundamentos/compute-clasico-serverless-y-runtime/1",
        "title": "Comprobar compatibilidad de una tarea",
        "code": "",
        "steps": [
          "Abre la configuración del compute de un notebook.",
          "Identifica el Runtime si es clásico, o la modalidad serverless.",
          "Consulta los requisitos de la función que deseas usar."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se identifica un entorno compatible antes de ejecutar el ejemplo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
