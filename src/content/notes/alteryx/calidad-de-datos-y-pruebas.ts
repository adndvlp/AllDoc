// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/definicion",
    "remember": "Una ejecución sin errores no garantiza datos correctos.",
    "examples": [
      {
        "id": "alteryx/calidad-de-datos-y-pruebas/definicion/1",
        "title": "Verificar totales",
        "code": "",
        "steps": [
          "Filter completed → Summarize amount Sum. Compara con el total conocido 1500 mediante Test o revisión en Browse.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La prueba pasa si el total es 1500.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/field-info-y-esquema",
    "remember": "Un cambio de tipo puede romper un workflow sin cambiar nombres.",
    "examples": [
      {
        "id": "alteryx/calidad-de-datos-y-pruebas/field-info-y-esquema/1",
        "title": "Auditar esquema",
        "code": "",
        "steps": [
          "Conecta Field Info después de Select de pedidos.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila por cada uno de los 5 campos definidos en pedidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/basic-data-profile-y-field-summary",
    "remember": "Utiliza el perfil para detectar problemas, no para corregirlos automáticamente.",
    "note": "Field Summary puede requerir Predictive Tools.",
    "examples": [
      {
        "id": "alteryx/calidad-de-datos-y-pruebas/basic-data-profile-y-field-summary/1",
        "title": "Perfilar clientes",
        "code": "",
        "steps": [
          "Conecta Basic Data Profile o Field Summary según disponibilidad.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "country contiene un valor nulo entre 6 filas; revisa métricas de la herramienta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/validacion-y-registros-rechazados",
    "remember": "Conserva motivos de rechazo para corregir el origen.",
    "examples": [
      {
        "id": "alteryx/calidad-de-datos-y-pruebas/validacion-y-registros-rechazados/1",
        "title": "Validar montos",
        "code": "",
        "steps": [
          "Text Input amount=100,-10,Null. Filter NOT IsNull([amount]) AND [amount]>=0.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "T:100; F:-10 y Null.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/test-message-y-expect-equals",
    "remember": "Haz fallar el flujo ante una discrepancia crítica.",
    "note": "Configura Message como error si el proceso debe detenerse; Expect Equals depende de disponibilidad.",
    "examples": [
      {
        "id": "alteryx/calidad-de-datos-y-pruebas/test-message-y-expect-equals/1",
        "title": "Comprobar cantidad de registros",
        "code": "",
        "steps": [
          "clientes → Count Records → Test: la única fila debe tener Count=6. Cambia condición a 7 para probar fallo.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Primera ejecución pasa; segunda informa una prueba fallida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/calidad-de-datos-y-pruebas/conciliacion-y-outliers",
    "remember": "No borres un outlier sin una regla de negocio.",
    "examples": [
      {
        "id": "alteryx/calidad-de-datos-y-pruebas/conciliacion-y-outliers/1",
        "title": "Validar totales de líneas",
        "code": "",
        "steps": [
          "Formula revenue en items; Summarize por order_id; Join con pedidos y Filter total_lineas distinto de amount.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "0 diferencias con los datos compartidos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
