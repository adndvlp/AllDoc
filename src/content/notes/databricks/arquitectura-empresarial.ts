// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/definicion",
    "remember": "Diseña desde necesidades de negocio, no desde una lista de productos.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/definicion/1",
        "title": "Diseñar un dominio de ventas",
        "code": "",
        "steps": [
          "Identifica fuentes y responsables de pedidos y clientes.",
          "Define contratos Bronze/Silver/Gold y permisos.",
          "Elige compute, orquestación y métricas de calidad."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Diseño con responsabilidades, flujos y controles verificables.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/star-schema-snowflake-schema-y-data-vault",
    "remember": "Elige modelo según consumo, trazabilidad e historial necesarios.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/star-schema-snowflake-schema-y-data-vault/1",
        "title": "Comparar modelados para pedidos",
        "code": "",
        "steps": [
          "Define order_id como grano de hechos de pedido.",
          "En estrella conecta dimensiones cliente y fecha.",
          "En Data Vault representa claves de cliente/pedido en hubs, su relación en un link y atributos históricos en satellites."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos modelos con objetivos distintos, no dos nombres para la misma estructura.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/data-mesh-data-fabric-y-data-products",
    "remember": "Una estructura de catálogos no crea por sí sola responsabilidad de dominio.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/data-mesh-data-fabric-y-data-products/1",
        "title": "Publicar un producto de datos de ventas",
        "code": "",
        "steps": [
          "Asigna un dominio propietario de ventas Gold.",
          "Publica contrato, descripción, permisos y objetivos de frescura.",
          "Registra consumidores y canal de soporte."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Producto de datos identificable con responsable y criterios de calidad.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/data-ownership-y-stewardship",
    "remember": "El propietario técnico de una tabla no siempre es su responsable de negocio.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/data-ownership-y-stewardship/1",
        "title": "Asignar responsabilidades a una métrica",
        "code": "",
        "steps": [
          "Identifica al responsable de la definición de ventas completadas.",
          "Asigna a un steward la revisión de calidad y documentación.",
          "Registra quién aprueba cambios de permisos y lógica."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Responsabilidades explícitas para definición, operación y acceso.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/escalabilidad-disponibilidad-y-resiliencia",
    "remember": "No confíes en Time Travel como única estrategia de backup.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/escalabilidad-disponibilidad-y-resiliencia/1",
        "title": "Probar recuperación del informe Gold",
        "code": "",
        "steps": [
          "Conserva entradas, código y configuración recuperables.",
          "Simula una pérdida de la tabla Gold en un entorno aislado.",
          "Reconstrúyela y compara con las métricas esperadas."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se recuperan los totales de 950 y se mide el tiempo de recuperación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/lakebridge-y-modernizacion",
    "remember": "No confundas conversión sintáctica con equivalencia semántica.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/lakebridge-y-modernizacion/1",
        "title": "Planificar migración de consultas heredadas",
        "code": "",
        "steps": [
          "Inventaría consultas y funciones específicas del motor de origen.",
          "Evalúa conversiones con herramientas compatibles como Lakebridge.",
          "Ejecuta validación de resultados y rendimiento por lote."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Inventario de consultas convertidas, pendientes y verificadas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/arquitectura-empresarial/well-architected-lakehouse",
    "remember": "Revisa compromisos y riesgos de cada decisión, no solo una lista de servicios.",
    "examples": [
      {
        "id": "databricks/arquitectura-empresarial/well-architected-lakehouse/1",
        "title": "Revisar arquitectura de ventas",
        "code": "",
        "steps": [
          "Evalúa permisos y red, recuperación, calidad y rendimiento del pipeline.",
          "Mide consumo y define alertas operativas.",
          "Registra riesgos, responsables y pruebas pendientes."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una revisión documentada con acciones concretas y criterios de aceptación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
