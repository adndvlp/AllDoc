// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/delta-lake/definicion",
    "remember": "Delta es un formato de tabla; Parquet es un formato de archivo.",
    "examples": [
      {
        "id": "databricks/delta-lake/definicion/1",
        "title": "Identificar el formato de orders",
        "language": "sql",
        "code": "DESCRIBE DETAIL orders;",
        "hint": "",
        "textOutput": "Una fila con format=delta y metadatos de la tabla, incluidos ubicación y número de archivos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/acid-y-concurrencia-optimista",
    "remember": "Un commit de tabla no equivale a una transacción arbitraria de varias tablas.",
    "examples": [
      {
        "id": "databricks/delta-lake/acid-y-concurrencia-optimista/1",
        "title": "Observar una escritura confirmada",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_tx AS SELECT * FROM orders;\nUPDATE lab_tx SET amount=110 WHERE order_id=101;\nDESCRIBE HISTORY lab_tx;",
        "hint": "",
        "textOutput": "Aparece una operación UPDATE posterior a la creación o reemplazo de la copia.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/time-travel-history-y-restore",
    "remember": "La historia no garantiza que todos los archivos antiguos sigan disponibles.",
    "note": "Usa un nombre nuevo o borra solo esa copia antes de repetir; RESTORE TABLE lab_history_once TO VERSION AS OF 0 recupera el contenido previo como nueva versión.",
    "examples": [
      {
        "id": "databricks/delta-lake/time-travel-history-y-restore/1",
        "title": "Leer el valor antes de un UPDATE",
        "language": "sql",
        "code": "CREATE TABLE lab_history_once USING DELTA AS SELECT order_id,amount FROM orders;\nUPDATE lab_history_once SET amount=110 WHERE order_id=101;\nSELECT amount FROM lab_history_once VERSION AS OF 0 WHERE order_id=101;",
        "hint": "VERSION AS OF 0 consulta el snapshot inicial sin revertir la tabla actual.",
        "textOutput": "100.00, suponiendo que la tabla no existía y la creación fue la versión 0.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/merge-into",
    "remember": "Deduplica el origen cuando varias filas puedan coincidir con una misma fila destino.",
    "examples": [
      {
        "id": "databricks/delta-lake/merge-into/1",
        "title": "Actualizar un pedido e insertar otro",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_merge AS SELECT order_id,amount FROM orders;\nMERGE INTO lab_merge t USING (SELECT * FROM VALUES (101,110),(999,50) AS v(order_id,amount)) s\nON t.order_id=s.order_id\nWHEN MATCHED THEN UPDATE SET t.amount=s.amount\nWHEN NOT MATCHED THEN INSERT (order_id,amount) VALUES(s.order_id,s.amount);\nSELECT * FROM lab_merge WHERE order_id IN (101,999) ORDER BY order_id;",
        "hint": "La condición ON identifica el pedido a actualizar; la rama NOT MATCHED agrega el identificador nuevo.",
        "textOutput": "(101,110.00), (999,50.00).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/schema-enforcement-y-evolution",
    "remember": "No actives evolución global solo para ocultar errores de origen.",
    "note": "Importa F según Datos compartidos; esta copia tiene una fila añadida intencionadamente.",
    "examples": [
      {
        "id": "databricks/delta-lake/schema-enforcement-y-evolution/1",
        "title": "Agregar una columna controladamente",
        "language": "python",
        "code": "base = spark.table('orders').select('order_id')\nbase.write.format('delta').mode('overwrite').saveAsTable('lab_evolve')\nbase.limit(1).withColumn('source', F.lit('web')).write.option('mergeSchema','true').mode('append').saveAsTable('lab_evolve')\nspark.table('lab_evolve').printSchema()",
        "hint": "",
        "textOutput": "El esquema incluye order_id y source; las filas previas tienen source=NULL.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/change-data-feed",
    "remember": "Activa CDF antes de los cambios que necesitas capturar.",
    "note": "Tabla nueva, creación versión 0 y UPDATE versión 1; usa un nombre nuevo al repetir. Los cambios tienen retención limitada.",
    "examples": [
      {
        "id": "databricks/delta-lake/change-data-feed/1",
        "title": "Leer los cambios de un UPDATE",
        "language": "sql",
        "code": "CREATE TABLE lab_cdf_once USING DELTA TBLPROPERTIES (delta.enableChangeDataFeed=true) AS SELECT order_id,amount FROM orders;\nUPDATE lab_cdf_once SET amount=110 WHERE order_id=101;\nSELECT order_id,amount,_change_type FROM table_changes('lab_cdf_once',1,1) ORDER BY _change_type;",
        "hint": "",
        "textOutput": "101 con preimage=100.00 y postimage=110.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/optimize-y-vacuum",
    "remember": "VACUUM puede impedir Time Travel a versiones antiguas.",
    "note": "Ejecuta después de MERGE de laboratorio; no reduzcas la retención para forzar un borrado.",
    "examples": [
      {
        "id": "databricks/delta-lake/optimize-y-vacuum/1",
        "title": "Inspeccionar archivos candidatos sin borrarlos",
        "language": "sql",
        "code": "VACUUM lab_merge DRY RUN;",
        "hint": "",
        "textOutput": "Lista los archivos elegibles, o ninguna fila si no cumplen la retención.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/partitioning-liquid-clustering-y-z-order",
    "remember": "No combines liquid clustering con particionado ni ZORDER en la misma tabla.",
    "note": "Requiere Runtime/warehouse compatible. Para tablas sin liquid clustering se puede usar OPTIMIZE ... ZORDER BY (...).",
    "examples": [
      {
        "id": "databricks/delta-lake/partitioning-liquid-clustering-y-z-order/1",
        "title": "Crear una tabla con clustering",
        "language": "sql",
        "code": "CREATE OR REPLACE TABLE lab_cluster CLUSTER BY (customer_id,order_date) AS SELECT * FROM orders;\nOPTIMIZE lab_cluster;",
        "hint": "",
        "textOutput": "Tabla con claves de clustering y operación de optimización; con 8 filas no se espera mejora medible.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/shallow-clone-y-deep-clone",
    "remember": "Una copia shallow no equivale a backup independiente.",
    "note": "Usa nombre nuevo y verifica soporte y permisos; la copia ocupa almacenamiento adicional.",
    "examples": [
      {
        "id": "databricks/delta-lake/shallow-clone-y-deep-clone/1",
        "title": "Crear una copia profunda",
        "language": "sql",
        "code": "CREATE TABLE lab_clone_once DEEP CLONE orders;\nSELECT COUNT(*) FROM lab_clone_once;",
        "hint": "",
        "textOutput": "8, sin modificar orders.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/deletion-vectors-column-mapping-y-propiedades",
    "remember": "Activar características puede elevar requisitos de compatibilidad de clientes.",
    "examples": [
      {
        "id": "databricks/delta-lake/deletion-vectors-column-mapping-y-propiedades/1",
        "title": "Inspeccionar configuración de una tabla",
        "language": "sql",
        "code": "SHOW TBLPROPERTIES orders;",
        "hint": "",
        "textOutput": "Lista de propiedades presentes; no se presupone que deletion vectors o column mapping estén habilitados.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/delta-lake/transacciones-y-constraints-de-delta",
    "remember": "No confundas RESTORE con deshacer una transacción aún no confirmada.",
    "examples": [
      {
        "id": "databricks/delta-lake/transacciones-y-constraints-de-delta/1",
        "title": "Comprobar atomicidad de un cambio inválido",
        "code": "",
        "steps": [
          "Crea lab_check con la restricción de la ficha SQL.",
          "Intenta insertar una fila con amount=-5.",
          "Ejecuta `SELECT COUNT(*) FROM lab_check`."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El conteo permanece en 0 si la tabla estaba vacía; no se confirma la fila inválida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
