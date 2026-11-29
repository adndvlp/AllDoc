// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/fechas-y-horas/definicion",
    "remember": "Separa fecha real de su presentación como cadena.",
    "examples": [
      {
        "id": "alteryx/fechas-y-horas/definicion/1",
        "title": "Convertir fecha local",
        "code": "",
        "steps": [
          "Text Input txt=\"15/09/2026\". Formula Date: DateTimeParse([txt], \"%d/%m/%Y\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2026-09-15.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimeformat",
    "remember": "%Y es año de cuatro cifras, %m mes y %d día.",
    "examples": [
      {
        "id": "alteryx/fechas-y-horas/datetimeformat/1",
        "title": "Crear año-mes",
        "code": "",
        "steps": [
          "Formula en pedidos: DateTimeFormat([order_date], \"%Y-%m\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101: 2026-08; 104: 2026-09.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimeyear-month-y-day",
    "remember": "Para agrupar por mes de varios años, conserva también el año.",
    "examples": [
      {
        "id": "alteryx/fechas-y-horas/datetimeyear-month-y-day/1",
        "title": "Extraer componentes",
        "code": "",
        "steps": [
          "En pedidos crea campos con DateTimeYear([order_date]), DateTimeMonth([order_date]) y DateTimeDay([order_date]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101: 2026, 8, 1.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimeadd",
    "remember": "El signo negativo resta tiempo.",
    "examples": [
      {
        "id": "alteryx/fechas-y-horas/datetimeadd/1",
        "title": "Vencimiento",
        "code": "",
        "steps": [
          "Formula sobre order_date: DateTimeAdd([order_date], 7, \"days\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101: 2026-08-08 (o con hora 00:00:00 según tipo).",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/fechas-y-horas/datetimediff",
    "remember": "El orden de argumentos afecta el signo.",
    "examples": [
      {
        "id": "alteryx/fechas-y-horas/datetimediff/1",
        "title": "Calcular antigüedad",
        "code": "",
        "steps": [
          "Text Input start=2026-09-01 y end=2026-09-10 como Date. Formula: DateTimeDiff([end], [start], \"days\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "9.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/fechas-y-horas/datetime-now-y-datetimenow",
    "remember": "El resultado depende de la ejecución y zona horaria.",
    "examples": [
      {
        "id": "alteryx/fechas-y-horas/datetime-now-y-datetimenow/1",
        "title": "Registrar ejecución",
        "code": "",
        "steps": [
          "Añade una Formula con DateTimeNow() a clientes.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas con una marca temporal de ejecución; no hay fecha fija esperada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
