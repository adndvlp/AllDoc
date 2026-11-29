// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/definicion",
    "remember": "Revisa datos sensibles, idioma soportado y exactitud de las extracciones.",
    "note": "Requiere Intelligence Suite.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/definicion/1",
        "title": "Extraer texto de PDF",
        "code": "",
        "steps": [
          "Crea un PDF de texto seleccionable con la línea Factura 101, total 100. Image Input → PDF to Text en lectura de contenido textual.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Texto que incluye Factura 101 y total 100 si el PDF está correctamente codificado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/sentiment-analysis-y-text-classification",
    "remember": "Los resultados son predicciones, no etiquetas verificadas.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/sentiment-analysis-y-text-classification/1",
        "title": "Clasificar comentarios",
        "code": "",
        "steps": [
          "Text Input con comentarios en inglés: Great service; Terrible service. Sentiment Analysis con configuración compatible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se esperan señales de sentimiento opuestas; puntuaciones dependen del modelo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/named-entity-recognition-y-part-of-speech",
    "remember": "El idioma y el modelo afectan resultados.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/named-entity-recognition-y-part-of-speech/1",
        "title": "Extraer entidades",
        "code": "",
        "steps": [
          "Text Input texto en inglés: Ana works in Mexico City. Named Entity Recognition con modelo inglés.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Candidatos como Ana y Mexico City, sin garantizar etiquetas exactas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/topic-modeling-y-text-summary",
    "remember": "Un corpus pequeño puede producir temas inestables.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/topic-modeling-y-text-summary/1",
        "title": "Explorar temas",
        "code": "",
        "steps": [
          "Text Input con 4 comentarios sobre envío y 4 sobre facturación; configura Topic Modeling con dos temas si disponible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dos grupos/temas candidatos; interpretación requiere revisar palabras y documentos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/image-input-image-to-text-y-barcode",
    "remember": "OCR puede confundir caracteres; valida contra original.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/image-input-image-to-text-y-barcode/1",
        "title": "Leer un importe",
        "code": "",
        "steps": [
          "Crea PNG con texto claro TOTAL 100; Image Input → Image to Text con idioma compatible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Texto que idealmente contiene TOTAL 100; no se garantiza coincidencia exacta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/extraccion-de-documentos-y-json",
    "remember": "La disponibilidad y exactitud dependen de producto, licencia y versión.",
    "note": "Key-Value Pair Extraction figura en Laboratory en el catálogo consultado; no presupongas Invoice Extractor universal.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/extraccion-de-documentos-y-json/1",
        "title": "Extraer un par",
        "code": "",
        "steps": [
          "Usa un documento de prueba con Total: 100, configura herramienta de extracción disponible y valida el resultado numérico.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Campo Total candidato con 100; si falta o es inválido, deriva a revisión.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/texto-documentos-e-ia/ia-generativa-y-ask-alteryx",
    "remember": "Verifica el resultado; no envíes información sensible sin autorización.",
    "note": "Prompt, LLM Override, Synthetic Input, Schema Fit o Precision Match dependen del producto/versión; no se tratan como herramientas base intercambiables.",
    "examples": [
      {
        "id": "alteryx/texto-documentos-e-ia/ia-generativa-y-ask-alteryx/1",
        "title": "Solicitar sugerencia de flujo",
        "code": "",
        "steps": [
          "Con datos sintéticos, pide sugerir cómo contar pedidos completed por cliente; revisa herramientas propuestas y ejecuta con Browse.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Un flujo correcto produce 1:2,2:1,3:1,4:2; la sugerencia concreta puede variar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
