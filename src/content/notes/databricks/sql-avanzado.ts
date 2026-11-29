// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/definicion",
    "remember": "La referencia indica qué entorno admite cada sentencia.",
    "note": "Configura el parameter marker en un cliente compatible.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/definicion/1",
        "title": "Construir un resultado parametrizable",
        "language": "sql",
        "code": "SELECT :importe * 2 AS resultado;",
        "hint": "",
        "textOutput": "Con importe numérico 10, resultado=20.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/sql-scripting-variables-y-control-de-flujo",
    "remember": "Un bloque procedural no implica por sí mismo atomicidad de todas las operaciones.",
    "note": "Ejecuta el bloque completo en entorno compatible con SQL scripting; los condition handlers y algunas características requieren versiones más recientes.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/sql-scripting-variables-y-control-de-flujo/1",
        "title": "Calcular un indicador mediante variable local",
        "language": "sql",
        "code": "BEGIN\n  DECLARE n INT DEFAULT 0;\n  SET n = (SELECT COUNT(*) FROM orders);\n  IF n > 0 THEN\n    SELECT n AS pedidos;\n  END IF;\nEND;",
        "hint": "",
        "textOutput": "Una fila pedidos=8.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/create-procedure-call-y-condition-handlers",
    "remember": "No ocultes errores que deberían detener un proceso.",
    "note": "Consulta sintaxis y privilegios actuales de CREATE PROCEDURE; no está disponible en todos los Runtime.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/create-procedure-call-y-condition-handlers/1",
        "title": "Definir un procedimiento de conteo",
        "code": "",
        "steps": [
          "En un esquema de laboratorio con soporte de procedimientos, crea un procedimiento que ejecute `SELECT COUNT(*) FROM orders`.",
          "Invócalo con CALL usando el nombre registrado.",
          "Configura un handler solo para errores que tengan una recuperación definida."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El procedimiento devuelve el conteo 8 según su implementación y cliente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/udf-y-udtf-sql",
    "remember": "No crees una función cuando una expresión nativa ya resuelve el problema.",
    "note": "Requiere CREATE FUNCTION en el esquema; es una tasa ilustrativa, no una regla fiscal aplicable a toda venta.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/udf-y-udtf-sql/1",
        "title": "Registrar una función de impuesto de práctica",
        "language": "sql",
        "code": "CREATE OR REPLACE FUNCTION lab_tax(x DECIMAL(10,2)) RETURNS DECIMAL(12,2) RETURN x*0.16;\nSELECT lab_tax(100.00) AS impuesto;",
        "hint": "",
        "textOutput": "16.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/parameter-markers-e-identifier",
    "remember": "Un nombre de tabla no se usa como un valor literal normal.",
    "note": "Requiere entorno compatible con IDENTIFIER y parámetros nombrados.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/parameter-markers-e-identifier/1",
        "title": "Seleccionar una tabla y filtrar un monto",
        "language": "python",
        "code": "q='SELECT COUNT(*) AS n FROM IDENTIFIER(:tabla) WHERE amount >= :monto'\nprint(spark.sql(q,args={'tabla':'orders','monto':200}).first()['n'])",
        "hint": "El parámetro tabla identifica el objeto; monto se enlaza como valor, sin construir SQL mediante concatenación.",
        "textOutput": "2.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/pivot-y-unpivot",
    "remember": "PIVOT cambia el grano y puede producir columnas NULL.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/pivot-y-unpivot/1",
        "title": "Obtener columnas por estado",
        "language": "sql",
        "code": "SELECT * FROM (SELECT status,amount FROM orders)\nPIVOT (SUM(amount) FOR status IN ('completed' AS completados,'cancelled' AS cancelados));",
        "hint": "PIVOT convierte cada estado especificado en una columna de suma.",
        "textOutput": "Una fila completados=950.00 y cancelados=220.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/higher-order-functions-y-lambdas",
    "remember": "Una lambda sobre un array conserva la colección como valor.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/higher-order-functions-y-lambdas/1",
        "title": "Duplicar montos de un arreglo",
        "language": "sql",
        "code": "SELECT transform(array(10,20,30),x -> x*2) AS valores;",
        "hint": "",
        "textOutput": "[20,40,60].",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/sql-avanzado/metadatos-show-describe-y-information-schema",
    "remember": "Los metadatos visibles dependen de tus privilegios.",
    "examples": [
      {
        "id": "databricks/sql-avanzado/metadatos-show-describe-y-information-schema/1",
        "title": "Contar columnas de customers",
        "language": "sql",
        "code": "SELECT COUNT(*) AS columnas FROM information_schema.columns WHERE table_schema='alldoc_lab' AND table_name='customers';",
        "hint": "",
        "textOutput": "4 columnas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];
