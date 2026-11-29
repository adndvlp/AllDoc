// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/definicion",
    "remember": "Alinea las columnas por nombre o posición de forma intencional.",
    "examples": [
      {
        "id": "alteryx/union-y-otras-combinaciones/definicion/1",
        "title": "Combinar meses",
        "code": "",
        "steps": [
          "Filter pedidos por order_date anterior a 2026-09-01 y conecta T y F a Union por nombre.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/union-por-nombre-y-posicion",
    "remember": "El mismo orden visual no garantiza el mismo significado.",
    "examples": [
      {
        "id": "alteryx/union-y-otras-combinaciones/union-por-nombre-y-posicion/1",
        "title": "Combinar esquemas",
        "code": "",
        "steps": [
          "Text Input A: id,amount=1,100; B: amount,id=200,2. Union por nombre.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "id=1 amount=100; id=2 amount=200.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/append-fields",
    "remember": "N por M registros producen N×M combinaciones.",
    "examples": [
      {
        "id": "alteryx/union-y-otras-combinaciones/append-fields/1",
        "title": "Agregar tipo de cambio",
        "code": "",
        "steps": [
          "Conecta pedidos a T y Text Input exchange_rate=20 a S.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas con exchange_rate=20.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/find-replace",
    "remember": "Las claves de referencia deben ser inequívocas.",
    "examples": [
      {
        "id": "alteryx/union-y-otras-combinaciones/find-replace/1",
        "title": "Traducir países",
        "code": "",
        "steps": [
          "Referencia country=Mexico, label=MX; Spain,ES; USA,US. Find Replace con coincidencia de campo completo y Append label.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Ana obtiene MX, Marta ES, John US; Diego no obtiene etiqueta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/fuzzy-match",
    "remember": "Una coincidencia sugerida requiere validación, no es identidad probada.",
    "examples": [
      {
        "id": "alteryx/union-y-otras-combinaciones/fuzzy-match/1",
        "title": "Revisar nombres similares",
        "code": "",
        "steps": [
          "Text Input id/name: 1,Ana Garcia; 2,Ana García; 3,Luis Perez. Fuzzy Match en modo purge, ID id, campo name y estilo de nombres; revisa pares.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El par 1/2 es candidato a revisar según umbral y normalización; no se garantiza una puntuación exacta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/union-y-otras-combinaciones/make-group",
    "remember": "Una cadena de coincidencias puede formar un grupo transitivo.",
    "examples": [
      {
        "id": "alteryx/union-y-otras-combinaciones/make-group/1",
        "title": "Agrupar posibles duplicados",
        "code": "",
        "steps": [
          "Text Input pares 1/2 y 2/3; Make Group con esos dos campos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Los IDs 1,2,3 pertenecen al mismo grupo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
