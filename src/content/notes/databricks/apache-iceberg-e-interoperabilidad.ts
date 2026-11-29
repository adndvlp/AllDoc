// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/definicion",
    "remember": "No son tres extensiones de archivo intercambiables.",
    "examples": [
      {
        "id": "databricks/apache-iceberg-e-interoperabilidad/definicion/1",
        "title": "Identificar el formato de una tabla",
        "language": "sql",
        "code": "DESCRIBE DETAIL orders;",
        "hint": "",
        "textOutput": "format=delta; una tabla Iceberg debe verificarse con los comandos admitidos para ese formato.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/snapshots-manifests-y-evolucion-de-iceberg",
    "remember": "La evolución de esquema no significa que todos los clientes soporten todas las características.",
    "examples": [
      {
        "id": "databricks/apache-iceberg-e-interoperabilidad/snapshots-manifests-y-evolucion-de-iceberg/1",
        "title": "Revisar metadatos de una tabla Iceberg",
        "code": "",
        "steps": [
          "Crea o registra una tabla Iceberg de prueba compatible.",
          "Inserta datos y revisa el historial disponible.",
          "Añade una columna compatible e inspecciona las filas anteriores."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se observa una nueva versión del estado; las filas antiguas tienen el campo nuevo ausente o NULL según esquema.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/managed-iceberg-foreign-iceberg-y-rest-catalog",
    "remember": "Comprueba permisos y capacidades de lectura/escritura del cliente.",
    "examples": [
      {
        "id": "databricks/apache-iceberg-e-interoperabilidad/managed-iceberg-foreign-iceberg-y-rest-catalog/1",
        "title": "Conectar un lector Iceberg externo",
        "code": "",
        "steps": [
          "Registra una tabla Iceberg de prueba en Unity Catalog.",
          "Configura un cliente compatible con el endpoint REST, credenciales y permisos.",
          "Lee el conteo y compáralo con Databricks."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El lector autorizado obtiene el mismo snapshot lógico si soporta las características usadas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/delta-uniform",
    "remember": "No equivale a habilitar escritura arbitraria por todos los motores.",
    "examples": [
      {
        "id": "databricks/apache-iceberg-e-interoperabilidad/delta-uniform/1",
        "title": "Validar interoperabilidad de lectura",
        "code": "",
        "steps": [
          "En una tabla Delta de prueba verifica requisitos de protocolo y versión.",
          "Habilita compatibilidad Iceberg mediante la configuración documentada.",
          "Espera a que los metadatos se actualicen y consulta desde un lector autorizado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El lector accede a los datos compatibles con las limitaciones de sincronización documentadas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/apache-iceberg-e-interoperabilidad/convert-to-delta",
    "remember": "No ejecutes la conversión sobre datos compartidos sin revisar efectos y requisitos.",
    "note": "Requiere acceso a la ruta y compute compatible; la conversión de Iceberg tiene requisitos distintos.",
    "examples": [
      {
        "id": "databricks/apache-iceberg-e-interoperabilidad/convert-to-delta/1",
        "title": "Convertir una copia Parquet",
        "code": "",
        "steps": [
          "Escribe una copia Parquet de orders en una ruta exclusiva de laboratorio.",
          "Ejecuta ``CONVERT TO DELTA parquet.`/ruta/de/prueba` `` con la ruta real.",
          "Lee la ubicación con formato delta y cuenta filas."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas y un log Delta en la ubicación convertida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
