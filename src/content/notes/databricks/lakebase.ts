// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/lakebase/definicion",
    "remember": "No uses sintaxis Delta como si fuera PostgreSQL.",
    "examples": [
      {
        "id": "databricks/lakebase/definicion/1",
        "title": "Elegir almacenamiento para una aplicación",
        "code": "",
        "steps": [
          "Usa Lakebase para registrar y actualizar pedidos individuales de una app.",
          "Sincroniza datos necesarios para análisis en el lakehouse por un mecanismo compatible.",
          "Consulta agregaciones en el entorno analítico."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La aplicación opera sobre transacciones y el equipo analítico consume datos preparados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakebase/proyectos-branches-y-compute",
    "remember": "Un branch de desarrollo no debe confundirse con una copia de seguridad permanente.",
    "examples": [
      {
        "id": "databricks/lakebase/proyectos-branches-y-compute/1",
        "title": "Probar un cambio de esquema aislado",
        "code": "",
        "steps": [
          "Crea un proyecto de prueba y un branch compatible.",
          "Conéctate al branch de desarrollo.",
          "Crea una tabla de prueba y verifica que no aparece en el branch de origen."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El cambio queda aislado según las reglas de branching de la modalidad elegida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakebase/conectividad-postgresql-y-autenticacion",
    "remember": "Usa TLS y credenciales de corta duración cuando corresponda.",
    "note": "Ejecuta desde un cliente PostgreSQL conectado a Lakebase, no desde Databricks SQL.",
    "examples": [
      {
        "id": "databricks/lakebase/conectividad-postgresql-y-autenticacion/1",
        "title": "Comprobar una sesión PostgreSQL",
        "language": "sql",
        "code": "SELECT current_database(),current_user;",
        "hint": "",
        "textOutput": "Una fila con base e identidad activas.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/lakebase/synced-tables-y-aplicaciones",
    "remember": "Una réplica sincronizada no es necesariamente bidireccional ni instantánea.",
    "note": "No modifiques el destino sincronizado salvo que el mecanismo lo permita expresamente.",
    "examples": [
      {
        "id": "databricks/lakebase/synced-tables-y-aplicaciones/1",
        "title": "Servir un catálogo de productos",
        "code": "",
        "steps": [
          "Selecciona products como fuente en el lakehouse.",
          "Configura sincronización hacia Lakebase si la modalidad la admite.",
          "Consulta el destino desde PostgreSQL y comprueba el estado de sincronización."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se muestran los 3 productos después de una sincronización exitosa.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
