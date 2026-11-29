// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/lakehouse-federation/definicion",
    "remember": "Federar no convierte el origen en una tabla Delta local.",
    "examples": [
      {
        "id": "databricks/lakehouse-federation/definicion/1",
        "title": "Elegir entre federación e ingesta",
        "code": "",
        "steps": [
          "Identifica una base operacional con una tabla de clientes.",
          "Usa federación para una consulta ocasional autorizada.",
          "Evalúa una copia incremental para análisis intensivo repetido."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se define una estrategia según latencia, carga y gobierno.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakehouse-federation/connections-y-foreign-catalogs",
    "remember": "No publiques credenciales de conexión en el código de ejemplo.",
    "examples": [
      {
        "id": "databricks/lakehouse-federation/connections-y-foreign-catalogs/1",
        "title": "Registrar una conexión de prueba",
        "code": "",
        "steps": [
          "En Catalog Explorer crea una connection a PostgreSQL con credenciales autorizadas.",
          "Crea el foreign catalog que represente la base remota.",
          "Concede acceso de lectura y consulta una tabla registrada."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La tabla remota se resuelve como catálogo.esquema.tabla cuando la conexión funciona.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakehouse-federation/pushdown-latencia-y-transferencia",
    "remember": "No presupongas que todo filtro o JOIN se delega.",
    "examples": [
      {
        "id": "databricks/lakehouse-federation/pushdown-latencia-y-transferencia/1",
        "title": "Comprobar un filtro federado",
        "code": "",
        "steps": [
          "Ejecuta una consulta con filtro selectivo sobre una tabla extranjera autorizada.",
          "Abre EXPLAIN y Query Profile cuando estén disponibles.",
          "Comprueba filtros remotos y volumen transferido."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se observa qué parte ejecutó el origen y qué parte Databricks.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakehouse-federation/catalog-federation-hive-metastore-y-aws-glue",
    "remember": "No confundas federar metadatos con enviar SQL a una base remota.",
    "examples": [
      {
        "id": "databricks/lakehouse-federation/catalog-federation-hive-metastore-y-aws-glue/1",
        "title": "Consultar un catálogo externo existente",
        "code": "",
        "steps": [
          "Registra una conexión de catálogo admitida con permisos adecuados.",
          "Crea un foreign catalog.",
          "Compara nombres de tablas y una lectura con el origen."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Los objetos compatibles son visibles sin migrar todos los archivos previamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
