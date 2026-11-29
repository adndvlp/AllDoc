// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/definicion",
    "remember": "Sin Group By se obtiene un agregado del flujo completo.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/definicion/1",
        "title": "Ventas completadas",
        "code": "",
        "steps": [
          "Filter status completed → Summarize: amount, Sum.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila con 1500.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/count-y-count-records",
    "remember": "Para contar pedidos después de un join, controla la granularidad.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/count-y-count-records/1",
        "title": "Contar pedidos",
        "code": "",
        "steps": [
          "Filter completed → Count Records.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/count-distinct-y-count-non-null",
    "remember": "Una fila repetida no equivale a un cliente nuevo.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/count-distinct-y-count-non-null/1",
        "title": "Contar clientes activos",
        "code": "",
        "steps": [
          "Filter completed → Summarize customer_id, Count Distinct.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "4 clientes distintos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/sum-average-min-y-max",
    "remember": "Selecciona el campo y añade una acción por cálculo.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/sum-average-min-y-max/1",
        "title": "Describir importes",
        "code": "",
        "steps": [
          "Filter completed → Summarize amount con Sum, Average, Min y Max.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "1500, 250, 100, 400.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/median-percentile-y-mode",
    "remember": "La media no siempre representa el centro de los datos.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/median-percentile-y-mode/1",
        "title": "Calcular mediana",
        "code": "",
        "steps": [
          "Text Input x=10,20,30,100; Summarize x, Median.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "25.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/varianza-y-desviacion-estandar",
    "remember": "Comprueba la convención antes de comparar con otro sistema.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/varianza-y-desviacion-estandar/1",
        "title": "Examinar dispersión",
        "code": "",
        "steps": [
          "Text Input x=5,5,5; Summarize con Variance y Standard Deviation.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Ambos resultados son 0.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/concatenate",
    "remember": "Ordena antes si necesitas una secuencia concreta; revisa comportamiento del motor.",
    "note": "Concatenate Distinct requiere AMP en las versiones que ofrecen esa acción.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/concatenate/1",
        "title": "Listar estados",
        "code": "",
        "steps": [
          "Text Input status=completed,cancelled; Summarize Concatenate con separador coma.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "completed,cancelled, si se conserva ese orden.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/group-by-y-varios-campos",
    "remember": "La granularidad final la definen los campos Group By.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/group-by-y-varios-campos/1",
        "title": "Ventas por cliente",
        "code": "",
        "steps": [
          "Filter completed → Summarize customer_id Group By y amount Sum.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "1:300; 2:300; 3:150; 4:750.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/filtrar-agregados",
    "remember": "Antes de agregar filtras pedidos; después filtras grupos.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/filtrar-agregados/1",
        "title": "Clientes con al menos 2 pedidos completados",
        "code": "",
        "steps": [
          "Filter completed → Summarize customer_id Group By y Count → Filter Count >= 2.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Clientes 1 y 4, ambos con 2 pedidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/summarize-y-agregaciones/weighted-average",
    "remember": "Una media de precios por producto no pondera las unidades vendidas automáticamente.",
    "examples": [
      {
        "id": "alteryx/summarize-y-agregaciones/weighted-average/1",
        "title": "Precio ponderado",
        "code": "",
        "steps": [
          "Text Input price,qty: 10,2 y 20,3. Weighted Average, price como valor y qty como peso.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "16.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
