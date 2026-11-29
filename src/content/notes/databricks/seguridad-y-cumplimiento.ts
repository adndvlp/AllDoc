// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/definicion",
    "remember": "Permitir acceso al workspace no implica acceso a datos.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/definicion/1",
        "title": "Verificar acceso de solo lectura",
        "code": "",
        "steps": [
          "Asigna a una identidad de prueba USE CATALOG, USE SCHEMA y SELECT sobre una tabla.",
          "Consulta la tabla.",
          "Intenta modificar una copia para la que no tenga MODIFY."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La lectura autorizada funciona y la modificación no autorizada se rechaza.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/oauth-pat-y-service-principals",
    "remember": "Prefiere OAuth y credenciales administradas frente a tokens personales incrustados.",
    "note": "Sustituye el hostname y usa el flujo soportado por tu cuenta.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/oauth-pat-y-service-principals/1",
        "title": "Autenticar la CLI de forma interactiva",
        "language": "bash",
        "code": "databricks auth login --host \"https://<workspace-host>\"\ndatabricks current-user me",
        "hint": "",
        "textOutput": "Tras autenticarte, se muestra la identidad de sesión.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/rbac-abac-y-governed-tags",
    "remember": "Un tag descriptivo por sí solo no aplica una política de acceso.",
    "note": "Verifica disponibilidad, requisitos de compute y permisos de administración.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/rbac-abac-y-governed-tags/1",
        "title": "Aplicar una política de clasificación",
        "code": "",
        "steps": [
          "Clasifica una columna de prueba como dato personal con un tag gobernado.",
          "Configura una política ABAC compatible que enmascare a un grupo restringido.",
          "Consulta con las identidades de prueba."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La política controla los valores según grupo y etiqueta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/vpc-vnet-privatelink-y-firewalls",
    "remember": "La red privada no sustituye autenticación ni autorización.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/vpc-vnet-privatelink-y-firewalls/1",
        "title": "Comprobar acceso a un endpoint privado",
        "code": "",
        "steps": [
          "Configura conectividad privada según el cloud y arquitectura admitidos.",
          "Prueba una conexión desde una red autorizada.",
          "Comprueba que el origen no permitido no puede acceder por la ruta restringida."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La conexión funciona únicamente según las reglas configuradas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/cifrado-y-customer-managed-keys",
    "remember": "Planifica rotación y acceso a claves antes de activarlas.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/cifrado-y-customer-managed-keys/1",
        "title": "Revisar cobertura de cifrado",
        "code": "",
        "steps": [
          "Identifica almacenamiento, discos y servicios gestionados del workspace.",
          "Revisa qué recursos admiten CMK.",
          "Verifica política de rotación y recuperación de claves."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Inventario con alcance de cifrado y responsables definidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/pii-clasificacion-privacidad-y-auditoria",
    "remember": "Enmascarar una consulta no elimina el dato subyacente.",
    "note": "Un agregado pequeño puede seguir permitiendo la reidentificación; aplica reglas de privacidad adicionales en producción.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/pii-clasificacion-privacidad-y-auditoria/1",
        "title": "Crear un conjunto sin nombres para análisis",
        "language": "sql",
        "code": "SELECT country,COUNT(*) AS clientes FROM customers GROUP BY country ORDER BY country;",
        "hint": "",
        "textOutput": "MX=2, US=2, NULL=1; el resultado no contiene nombres.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/seguridad-y-cumplimiento/disaster-recovery-rpo-y-rto",
    "remember": "Prueba la recuperación, no solo la creación de copias.",
    "examples": [
      {
        "id": "databricks/seguridad-y-cumplimiento/disaster-recovery-rpo-y-rto/1",
        "title": "Diseñar una prueba de restauración",
        "code": "",
        "steps": [
          "Define RPO y RTO de las ventas Gold.",
          "Restaura datos y configuración en un entorno aislado autorizado.",
          "Ejecuta el informe de referencia y mide el tiempo."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se documenta si la recuperación cumple objetivos y conserva la métrica de ventas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
