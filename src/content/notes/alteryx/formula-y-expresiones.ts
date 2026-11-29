// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/definicion",
    "remember": "Una Formula normal calcula por fila, no por todo el grupo.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/definicion/1",
        "title": "Calcular ingresos por línea",
        "code": "",
        "steps": [
          "En items crea revenue Fixed Decimal 12.2 con [quantity] * [unit_price].",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La línea 1 tiene revenue 100.00.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/condiciones-if-e-iif",
    "remember": "Cada rama debe devolver un tipo compatible.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/condiciones-if-e-iif/1",
        "title": "Clasificar un pedido",
        "code": "",
        "steps": [
          "Formula, campo segment V_String: IF [amount] >= 300 THEN \"High\" ELSEIF [amount] >= 150 THEN \"Medium\" ELSE \"Low\" ENDIF.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101 Low, 102 Medium, 103 High.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/switch",
    "remember": "El segundo argumento es el resultado por defecto.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/switch/1",
        "title": "Traducir estados",
        "code": "",
        "steps": [
          "Formula: Switch([status], \"Otro\", \"completed\", \"Completado\", \"cancelled\", \"Cancelado\").",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101 Completado, 104 Cancelado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/matematicas-y-redondeo",
    "remember": "Round en Alteryx recibe el múltiplo de redondeo, no el número de decimales.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/matematicas-y-redondeo/1",
        "title": "Redondear un ratio",
        "code": "",
        "steps": [
          "Text Input con x=12.345. Formula: Round([x], 0.01).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "12.35.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/division-y-ratios",
    "remember": "Una tasa necesita un denominador definido.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/division-y-ratios/1",
        "title": "Evitar división por cero",
        "code": "",
        "steps": [
          "Text Input con x=3 y n=0. Formula: IF [n] = 0 THEN Null() ELSE 100.0 * [x] / [n] ENDIF.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El porcentaje queda Null.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/conversiones",
    "remember": "Revisa los valores inválidos antes de convertirlos.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/conversiones/1",
        "title": "Convertir importe de texto",
        "code": "",
        "steps": [
          "Text Input con txt=\"125.50\". Formula: ToNumber([txt]).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "125.5 como número.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/operadores-matematicos",
    "remember": "Usa paréntesis para expresar prioridad y conserva precisión suficiente.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/operadores-matematicos/1",
        "title": "Probar cálculos",
        "code": "",
        "steps": [
          "Text Input x=-9, y=4; Formula crea campos con Abs([x]), Sqrt([y]), Pow([y],2), Mod([y],3), Ceil(2.1), Floor(2.9).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "9,2,16,1,3,2, respectivamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/formula-y-expresiones/iif",
    "remember": "Úsala para alternativas sencillas.",
    "examples": [
      {
        "id": "alteryx/formula-y-expresiones/iif/1",
        "title": "Crear bandera numérica",
        "code": "",
        "steps": [
          "En pedidos, Formula crea flag Int32: IIF([status]=\"completed\",1,0).",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "101:1; 104:0; suma de las banderas=6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
