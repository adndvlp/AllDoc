// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/definicion",
    "remember": "El nombre completo de una tabla es catálogo.esquema.tabla.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/definicion/1",
        "title": "Consultar el contexto actual",
        "language": "sql",
        "code": "SELECT current_catalog() AS catalogo, current_schema() AS esquema;",
        "hint": "",
        "textOutput": "Una fila con el catálogo seleccionado y `alldoc_lab` tras la preparación.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/catalogos-esquemas-y-metadatos",
    "remember": "Usa nombres de tres partes cuando cambies de contexto.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/catalogos-esquemas-y-metadatos/1",
        "title": "Encontrar las tablas de práctica",
        "language": "sql",
        "code": "SHOW TABLES IN alldoc_lab;",
        "hint": "",
        "textOutput": "Aparecen customers, orders, products y order_items, además de los objetos de práctica que hayas creado.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/managed-y-external-tables",
    "remember": "DROP de una external no elimina sus archivos.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/managed-y-external-tables/1",
        "title": "Comprobar el tipo de tabla",
        "language": "sql",
        "code": "DESCRIBE EXTENDED orders;",
        "hint": "",
        "textOutput": "La salida contiene `Type` con `MANAGED` y `Provider` con `delta` si se siguió la preparación.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/volumes-archivos-no-tabulares",
    "remember": "Tabla para datos tabulares; volumen para archivos.",
    "note": "Necesitas CREATE VOLUME; las rutas usan /Volumes/<catalogo>/alldoc_lab/lab_files.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/volumes-archivos-no-tabulares/1",
        "title": "Crear un volumen de laboratorio",
        "language": "sql",
        "code": "CREATE VOLUME IF NOT EXISTS lab_files;\nSHOW VOLUMES;",
        "hint": "",
        "textOutput": "La lista incluye `lab_files`.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/storage-credentials-y-external-locations",
    "remember": "No guardes claves cloud dentro del código.",
    "note": "Los pasos y credenciales dependen de AWS, Azure o GCP.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/storage-credentials-y-external-locations/1",
        "title": "Registrar acceso a un prefijo de archivos",
        "code": "",
        "steps": [
          "Como administrador, crea una storage credential con una identidad cloud autorizada.",
          "Registra la external location del prefijo de ingesta.",
          "Concede acceso únicamente al grupo de ingesta."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La ruta registrada puede usarse por las identidades autorizadas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/grant-revoke-y-ownership",
    "remember": "Tener SELECT no reemplaza los privilegios de uso de catálogo y esquema.",
    "note": "Para conceder SELECT a `analysts` se requiere un grupo existente, autoridad sobre el objeto y los permisos USE correspondientes.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/grant-revoke-y-ownership/1",
        "title": "Revisar los permisos de pedidos",
        "language": "sql",
        "code": "SHOW GRANTS ON TABLE orders;",
        "hint": "",
        "textOutput": "Se muestran los privilegios visibles para tu identidad.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/users-groups-y-service-principals",
    "remember": "Concede permisos a grupos y usa identidades de servicio para producción.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/users-groups-y-service-principals/1",
        "title": "Separar analistas y automatización",
        "code": "",
        "steps": [
          "Crea o sincroniza el grupo `analysts`.",
          "Crea una identidad de servicio para el pipeline.",
          "Configura el job para ejecutar como esa identidad y verifica sus permisos."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Los analistas consultan tablas y el pipeline puede escribir solo en sus destinos autorizados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/row-filters-y-column-masks",
    "remember": "Un filtro de filas no oculta automáticamente columnas.",
    "note": "Requiere entorno compatible y permiso para administrar la tabla y función.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/row-filters-y-column-masks/1",
        "title": "Restringir ventas por región",
        "code": "",
        "steps": [
          "En una tabla de prueba registra una función de filtro que permita solo `MX` a un grupo restringido.",
          "Aplica la función como row filter desde Catalog Explorer.",
          "Consulta la tabla como una identidad del grupo."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Esa identidad ve únicamente filas permitidas; comprueba también el acceso desde otra identidad.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/lineage-tags-e-information-schema",
    "remember": "El linaje observado ayuda a evaluar impactos, no sustituye pruebas.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/lineage-tags-e-information-schema/1",
        "title": "Encontrar las columnas de orders",
        "language": "sql",
        "code": "SELECT column_name, data_type\nFROM information_schema.columns\nWHERE table_schema = 'alldoc_lab' AND table_name = 'orders'\nORDER BY ordinal_position;",
        "hint": "",
        "textOutput": "Seis columnas: order_id, customer_id, amount, order_date, status, coupon_code.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/unity-catalog-y-gobernanza/delta-sharing-opensharing-marketplace-y-clean-rooms",
    "remember": "Compartir no significa conceder acceso al workspace completo.",
    "note": "Para Marketplace o Clean Rooms, consulta disponibilidad y requisitos de publicación y colaboración.",
    "examples": [
      {
        "id": "databricks/unity-catalog-y-gobernanza/delta-sharing-opensharing-marketplace-y-clean-rooms/1",
        "title": "Compartir un agregado de ventas",
        "code": "",
        "steps": [
          "Crea una tabla Gold sin información personal.",
          "Añádela a un share y autoriza un recipient de prueba.",
          "Comprueba que el recipient solo vea los activos compartidos."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El destinatario autorizado puede consultar el agregado, no las tablas privadas de origen.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
