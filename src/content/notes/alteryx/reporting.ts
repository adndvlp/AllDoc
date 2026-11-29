// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/reporting/definicion",
    "remember": "Una tabla de datos y un fragmento de informe son tipos de salida distintos.",
    "examples": [
      {
        "id": "alteryx/reporting/definicion/1",
        "title": "Crear informe de ventas",
        "code": "",
        "steps": [
          "Filter completed → Summarize por status y Sum amount → Table → Render a PDF local de prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Informe con completed y 1500.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/reporting/table-y-report-text",
    "remember": "Conserva el campo de reporte para Layout o Render.",
    "examples": [
      {
        "id": "alteryx/reporting/table-y-report-text/1",
        "title": "Agregar título",
        "code": "",
        "steps": [
          "Resume pedidos por status; Table; agrega Report Text con título Ventas por estado y combina mediante Layout.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Informe con título y tabla de 2 estados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/reporting/interactive-chart",
    "remember": "Agrega previamente si el gráfico necesita una fila por categoría.",
    "examples": [
      {
        "id": "alteryx/reporting/interactive-chart/1",
        "title": "Comparar ventas",
        "code": "",
        "steps": [
          "Summarize pedidos completed por customer_id con Sum amount; Interactive Chart, barras con cliente en X y suma en Y.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Barras 300,300,150,750 para IDs 1–4.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/reporting/layout-header-footer-e-image",
    "remember": "Configura orientación y orden de fragmentos.",
    "examples": [
      {
        "id": "alteryx/reporting/layout-header-footer-e-image/1",
        "title": "Organizar informe",
        "code": "",
        "steps": [
          "Conecta fragmentos de título y tabla de ventas a Layout vertical; añade encabezado/pie si disponibles; Render.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El título precede a la tabla en el archivo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/reporting/render-y-email",
    "remember": "Prueba Render localmente antes de enviar; verifica destinatarios y restricciones.",
    "note": "Email requiere infraestructura y permisos de envío; evita destinatarios reales en pruebas.",
    "examples": [
      {
        "id": "alteryx/reporting/render-y-email/1",
        "title": "Exportar sin enviar correo",
        "code": "",
        "steps": [
          "Conecta Layout a Render y elige PDF en carpeta de prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se crea un PDF; no se envía ningún correo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/reporting/report-map",
    "remember": "Primero construye geometrías válidas.",
    "examples": [
      {
        "id": "alteryx/reporting/report-map/1",
        "title": "Representar tiendas",
        "code": "",
        "steps": [
          "Crea dos puntos con coordenadas compartidas; Report Map con capa de puntos; Render.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Mapa con dos marcadores en el área de ejemplo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/reporting/overlay-y-leyendas",
    "remember": "No alteran por sí mismos los datos de origen.",
    "examples": [
      {
        "id": "alteryx/reporting/overlay-y-leyendas/1",
        "title": "Presentar símbolos",
        "code": "",
        "steps": [
          "Usa Report Map de tiendas_geo con símbolos por tienda; construye o ajusta la leyenda compatible y Render.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Mapa con leyenda que identifica los símbolos configurados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
