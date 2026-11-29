// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/administracion-de-databricks/definicion",
    "remember": "No uses un rol de administrador para tareas diarias de análisis.",
    "examples": [
      {
        "id": "databricks/administracion-de-databricks/definicion/1",
        "title": "Ubicar los ámbitos de administración",
        "code": "",
        "steps": [
          "Accede al Account Console con una identidad autorizada.",
          "Revisa la lista de workspaces.",
          "Abre la configuración administrativa de un workspace de prueba."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se distinguen configuraciones de cuenta y configuraciones locales.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/administracion-de-databricks/workspace-y-entornos",
    "remember": "Un workspace separado no reemplaza los permisos de datos.",
    "examples": [
      {
        "id": "databricks/administracion-de-databricks/workspace-y-entornos/1",
        "title": "Aislar un despliegue de prueba",
        "code": "",
        "steps": [
          "Define un workspace de desarrollo y un destino de producción autorizado.",
          "Asigna catálogos y grupos a cada ámbito.",
          "Verifica que el grupo de desarrollo no pueda escribir en producción."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La prueba de escritura no autorizada se deniega.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/administracion-de-databricks/identity-federation-scim-y-sso",
    "remember": "Autenticación y aprovisionamiento son funciones diferentes.",
    "examples": [
      {
        "id": "databricks/administracion-de-databricks/identity-federation-scim-y-sso/1",
        "title": "Incorporar un grupo del proveedor de identidad",
        "code": "",
        "steps": [
          "Configura el mecanismo de aprovisionamiento admitido.",
          "Sincroniza un grupo de prueba.",
          "Asígnalo al workspace y revisa sus permisos."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Los miembros sincronizados tienen el acceso asignado; no se les conceden permisos de tablas automáticamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/administracion-de-databricks/compute-policies-instance-pools-y-access-modes",
    "remember": "El modo de acceso afecta compatibilidad de librerías y APIs.",
    "note": "Pools y opciones de nodos dependen del proveedor y tipo de compute.",
    "examples": [
      {
        "id": "databricks/administracion-de-databricks/compute-policies-instance-pools-y-access-modes/1",
        "title": "Limitar compute de laboratorio",
        "code": "",
        "steps": [
          "Crea una policy que restrinja tipos de nodos y máximos workers.",
          "Asigna la policy al grupo de laboratorio.",
          "Intenta elegir una configuración fuera del límite."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La configuración no permitida se bloquea o no aparece.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/administracion-de-databricks/cuotas-limites-y-runtime",
    "remember": "No asumas que una función de la documentación existe en tu compute.",
    "examples": [
      {
        "id": "databricks/administracion-de-databricks/cuotas-limites-y-runtime/1",
        "title": "Investigar un error de capacidad",
        "code": "",
        "steps": [
          "Revisa el mensaje del job o warehouse que no inicia.",
          "Comprueba cuota cloud, policy y límites del workspace.",
          "Ajusta capacidad o solicita ampliación por el canal autorizado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se identifica si el bloqueo es de capacidad, permisos o configuración.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/administracion-de-databricks/migracion-de-hive-metastore-a-unity-catalog",
    "remember": "Valida datos y permisos antes de retirar el origen.",
    "examples": [
      {
        "id": "databricks/administracion-de-databricks/migracion-de-hive-metastore-a-unity-catalog/1",
        "title": "Migrar una tabla de prueba",
        "code": "",
        "steps": [
          "Inventaría ubicación, formato, propietarios y consultas dependientes.",
          "Migra mediante el mecanismo soportado para su tipo de tabla.",
          "Compara conteos y sumas y prueba permisos en Unity Catalog."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Origen y destino producen métricas equivalentes antes del corte.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
