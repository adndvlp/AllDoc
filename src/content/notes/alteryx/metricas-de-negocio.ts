// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/definicion",
    "remember": "Define numerador, denominador, periodo y población.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/definicion/1",
        "title": "Calcular ticket promedio",
        "code": "",
        "steps": [
          "Filter completed → Summarize Average de amount.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "250 por pedido completado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/tasas-y-porcentajes",
    "remember": "No filtres el denominador antes de contar si quieres una tasa global.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/tasas-y-porcentajes/1",
        "title": "Tasa de finalización",
        "code": "",
        "steps": [
          "Formula flag=IIF([status]=\"completed\",1,0); Summarize Sum flag y Count; Formula 100.0*[Sum_flag]/[Count] usando nombres reales de salida.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "75%.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/segmentacion-y-top-n",
    "remember": "Clasifica al nivel cliente después de agregar pedidos.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/segmentacion-y-top-n/1",
        "title": "Top de clientes",
        "code": "",
        "steps": [
          "Filter completed → Summarize por cliente, Sum amount → Sort total DESC, customer_id ASC → Sample First 2.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Cliente 4 (750) y cliente 1 (300).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/comparacion-temporal",
    "remember": "Ordena por periodo y completa los periodos faltantes si son relevantes.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/comparacion-temporal/1",
        "title": "Variación mensual",
        "code": "",
        "steps": [
          "Filter completed → Formula year_month → Summarize por year_month Sum amount → Sort year_month → Multi-Row Formula resta [Row-1:total] del total actual.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Agosto 600; septiembre 900; diferencia septiembre +300.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/cohortes-y-retencion",
    "remember": "Cuenta clientes distintos, no transacciones.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/cohortes-y-retencion/1",
        "title": "Retención de compradores",
        "code": "",
        "steps": [
          "Filter completed → agrupa por cliente y mes, conserva una fila por combinación; identifica primer mes con Summarize Min y Join; cuenta clientes de agosto que aparecen en septiembre.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Cohorte agosto: clientes 1 y 2; ninguno compra en septiembre; retención 0/2=0%.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/churn-y-funnel",
    "remember": "No confundas ausencia de pedidos con abandono confirmado.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/churn-y-funnel/1",
        "title": "Conversión de registros",
        "code": "",
        "steps": [
          "clientes → Join pedidos completados → Summarize Count Distinct customer_id; divide entre Count Records de clientes.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "4/6 = 66.67% de clientes con compra completada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/inventario-y-conciliacion-financiera",
    "remember": "El precio del catálogo no siempre es el precio de la transacción.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/inventario-y-conciliacion-financiera/1",
        "title": "Unidades vendidas",
        "code": "",
        "steps": [
          "Join items y pedidos; Filter completed; Summarize por product_id, Sum quantity.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Producto 1: 4; producto 2: 5; producto 3: 6, según las líneas compartidas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/metricas-de-negocio/fecha-de-primera-compra-y-antiguedad",
    "remember": "Une a la dimensión cliente después de agregar si solo necesitas sus atributos.",
    "examples": [
      {
        "id": "alteryx/metricas-de-negocio/fecha-de-primera-compra-y-antiguedad/1",
        "title": "Medir activación",
        "code": "",
        "steps": [
          "Filter completed → Summarize customer_id Group By, order_date Min → Join clientes → Formula DateTimeDiff([Min_order_date],[signup_date],\"days\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Ana tiene 203 días entre 2026-01-10 y 2026-08-01.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
