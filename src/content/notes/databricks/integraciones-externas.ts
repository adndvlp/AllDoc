// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/definicion",
    "remember": "Evita duplicar la orquestación y transformación en varias herramientas sin motivo.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/definicion/1",
        "title": "Diseñar una integración de negocio",
        "code": "",
        "steps": [
          "Define ingesta desde PostgreSQL.",
          "Transforma en Databricks con SQL o PySpark.",
          "Consume Gold desde Power BI."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Cada componente tiene un propósito y permisos definidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/dbt",
    "remember": "ref() define una dependencia entre modelos; no extrae datos del origen.",
    "note": "Fragmento de modelo dbt, no SQL directo; declara la fuente lab.orders y configura el adaptador.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/dbt/1",
        "title": "Crear un modelo de pedidos completados",
        "language": "sql",
        "code": "SELECT order_id,amount FROM {{ source('lab','orders') }} WHERE status='completed'",
        "hint": "",
        "textOutput": "El modelo contiene 6 filas cuando dbt compila y ejecuta contra los datos compartidos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/airflow-y-azure-data-factory",
    "remember": "Un orquestador no reemplaza las transformaciones de Spark.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/airflow-y-azure-data-factory/1",
        "title": "Lanzar un job desde un orquestador",
        "code": "",
        "steps": [
          "Configura la conexión Databricks con identidad autorizada.",
          "Define una tarea que ejecute el job de laboratorio por su ID.",
          "Espera el resultado y registra el run_id."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El orquestador informa éxito o fallo de la ejecución real del job.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/fivetran-airbyte-y-kafka",
    "remember": "Un conector puede replicar datos sin aplicar reglas de negocio.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/fivetran-airbyte-y-kafka/1",
        "title": "Replicar una tabla de origen",
        "code": "",
        "steps": [
          "Configura un conector de prueba hacia un destino autorizado.",
          "Ejecuta una carga inicial.",
          "Modifica una fila de origen y verifica la propagación."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La copia refleja el cambio según el modo y frecuencia de sincronización.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/clientes-bi-y-sql-connector-for-python",
    "remember": "Usa el conector SQL para consultas; no es una sesión Spark distribuida.",
    "note": "Requiere databricks-sql-connector; el ejemplo usa un token autorizado vía entorno, prefiere OAuth para producción.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/clientes-bi-y-sql-connector-for-python/1",
        "title": "Consultar desde Python externo",
        "language": "python",
        "code": "import os\nfrom databricks import sql\nwith sql.connect(server_hostname=os.environ['DATABRICKS_SERVER_HOSTNAME'],http_path=os.environ['DATABRICKS_HTTP_PATH'],access_token=os.environ['DATABRICKS_TOKEN']) as conn:\n    with conn.cursor() as cur:\n        cur.execute('SELECT 1 AS prueba')\n        print(cur.fetchone()[0])",
        "hint": "",
        "textOutput": "1, si el warehouse y credenciales son válidos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/ci-cd-externo-y-terraform",
    "remember": "Separa permisos de validación de permisos de despliegue.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/ci-cd-externo-y-terraform/1",
        "title": "Definir etapas de entrega",
        "code": "",
        "steps": [
          "Configura una etapa que ejecute pruebas y bundle validate.",
          "Exige aprobación para el target de producción.",
          "Despliega con identidad de servicio limitada."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Solo una versión aprobada se despliega a producción.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/integraciones-externas/migraciones-de-snowflake-redshift-teradata-y-hadoop",
    "remember": "Una consulta que compila puede devolver una métrica diferente.",
    "examples": [
      {
        "id": "databricks/integraciones-externas/migraciones-de-snowflake-redshift-teradata-y-hadoop/1",
        "title": "Validar un informe migrado",
        "code": "",
        "steps": [
          "Selecciona un informe y registra su resultado en origen para un periodo fijo.",
          "Adapta funciones, tipos y nombres al dialecto Databricks.",
          "Compara filas, agregados y casos de NULL."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se documentan equivalencias y diferencias antes de retirar el origen.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
