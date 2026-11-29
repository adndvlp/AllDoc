// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/unique-y-duplicados/definicion",
    "remember": "Define qué campos constituyen un duplicado y qué fila conservar.",
    "examples": [
      {
        "id": "alteryx/unique-y-duplicados/definicion/1",
        "title": "Identificar emails repetidos",
        "code": "",
        "steps": [
          "Normaliza email con LowerCase(Trim(...)), ordena por lead_id y aplica Unique por email_norm.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "U: 1,4,5; D: 2,3,6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/unique-y-duplicados/duplicados-por-varios-campos",
    "remember": "Dos registros con el mismo email pueden ser eventos distintos si cambia source.",
    "examples": [
      {
        "id": "alteryx/unique-y-duplicados/duplicados-por-varios-campos/1",
        "title": "Deduplicar por canal",
        "code": "",
        "steps": [
          "En leads normalizados ordena lead_id y aplica Unique por email_norm y source.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "U: 1,3,4,5,6; D: 2.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/unique-y-duplicados/conservar-el-mas-reciente",
    "remember": "Ordena con un desempate estable.",
    "examples": [
      {
        "id": "alteryx/unique-y-duplicados/conservar-el-mas-reciente/1",
        "title": "Último pedido por cliente",
        "code": "",
        "steps": [
          "Sort order_date DESC, order_id DESC; Unique por customer_id.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "U contiene 102,104,105,107,108 (orden de salida no garantizado).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
