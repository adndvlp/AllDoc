// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/definicion",
    "remember": "Ordena y define grupos antes de aplicar cálculos secuenciales.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/definicion/1",
        "title": "Acumular ventas",
        "code": "",
        "steps": [
          "Filter completed → Sort order_date,order_id ASC → Running Total sobre amount.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Acumulados 100,300,600,750,1150,1500.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/multi-row-formula-y-lag",
    "remember": "Configura el valor para filas inexistentes; no cruces grupos accidentalmente.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/multi-row-formula-y-lag/1",
        "title": "Venta anterior",
        "code": "",
        "steps": [
          "Filter completed → Sort order_date,order_id → Multi-Row Formula crea previous_amount Double con [Row-1:amount]; filas inexistentes Null.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101 Null; 102 100; 103 200; 105 300; 106 150; 108 400.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/grupos-y-numeracion",
    "remember": "Equivale al concepto de PARTITION BY, no a Summarize.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/grupos-y-numeracion/1",
        "title": "Numerar pedidos por cliente",
        "code": "",
        "steps": [
          "Sort customer_id,order_date,order_id; Multi-Row Formula crea seq Int32, Group By customer_id, fila inexistente Null, expresión IF IsNull([Row-1:seq]) THEN 1 ELSE [Row-1:seq]+1 ENDIF.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Cliente 1: 101=1,102=2; cliente 4:106=1,108=2.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/running-total",
    "remember": "Usa agrupación cuando quieras un acumulado independiente por cliente.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/running-total/1",
        "title": "Acumular por cliente",
        "code": "",
        "steps": [
          "Filter completed → Sort customer_id,order_date,order_id → Running Total amount agrupado por customer_id.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Cliente 1:100,300; cliente 4:400,750.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/rank-y-dense-rank",
    "remember": "La regla de empate debe responder al objetivo del ranking.",
    "note": "Rank apareció en Designer 2024.2 y requiere AMP; revisa edición.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/rank-y-dense-rank/1",
        "title": "Comparar empates",
        "code": "",
        "steps": [
          "Filter completed → Summarize total por customer_id → Rank descendente por total, genera Standard/Competition Ranking y Dense Ranking según etiquetas disponibles.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "750:1/1; 300:2/2 (dos clientes); 150:4/3.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/promedio-movil-y-lead",
    "remember": "Decide qué hacer con los bordes de la ventana.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/promedio-movil-y-lead/1",
        "title": "Promedio de dos pedidos",
        "code": "",
        "steps": [
          "Filter completed → Sort cronológico → Multi-Row Formula con 1 fila vecina, Null fuera del grupo, expresión IF IsNull([Row-1:amount]) THEN [amount] ELSE ([amount]+[Row-1:amount])/2 ENDIF.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Primer promedio 100; segundo 150; tercero 250.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/multi-field-formula",
    "remember": "No equivale a Multi-Row Formula: recorre columnas, no filas vecinas.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/multi-field-formula/1",
        "title": "Redondear columnas",
        "code": "",
        "steps": [
          "Text Input a=1.234,b=2.345 como Double. Multi-Field Formula selecciona ambos, expresión Round([_CurrentField_],0.01).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "1.23 y 2.35.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/generate-rows",
    "remember": "La condición debe terminar en un número finito de iteraciones.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/generate-rows/1",
        "title": "Crear calendario de días",
        "code": "",
        "steps": [
          "Generate Rows crea day Int32: inicialización 1, condición [day]<=3, incremento [day]+1.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "1,2,3.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calculos-entre-filas-y-ventanas/lead-y-comparacion-futura",
    "remember": "Ordena por el criterio que define qué fila es siguiente.",
    "examples": [
      {
        "id": "alteryx/calculos-entre-filas-y-ventanas/lead-y-comparacion-futura/1",
        "title": "Traer importe siguiente",
        "code": "",
        "steps": [
          "Filter completed → Sort order_date,order_id → Multi-Row Formula crea next_amount Double con [Row+1:amount] y Null para fila inexistente.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101:200; 108:Null.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
