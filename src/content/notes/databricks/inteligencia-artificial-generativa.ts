// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/definicion",
    "remember": "Una salida generada puede ser incorrecta aunque suene convincente.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/definicion/1",
        "title": "Definir una prueba de respuesta",
        "code": "",
        "steps": [
          "Escribe una pregunta de negocio con respuesta conocida.",
          "Envía al modelo un prompt con el contexto permitido.",
          "Compara respuesta y referencias con el resultado de SQL."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se registra si la respuesta coincide con la referencia, no una garantía de acierto.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/llms-prompting-e-inferencia",
    "remember": "No incluyas secretos ni datos no autorizados en prompts.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/llms-prompting-e-inferencia/1",
        "title": "Solicitar un resumen controlado",
        "code": "",
        "steps": [
          "Usa un endpoint de modelo autorizado en la interfaz de prueba.",
          "Envía: «Resume en una oración: completed=6, cancelled=2».",
          "Comprueba que mantenga ambos conteos."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Texto de salida variable; el criterio de éxito es preservar 6 completados y 2 cancelados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/foundation-model-apis-y-ai-functions",
    "remember": "Verifica firma del modelo, permisos y costo antes de ejecutar.",
    "note": "No se presupone un nombre de endpoint universal ni una salida determinista.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/foundation-model-apis-y-ai-functions/1",
        "title": "Clasificar texto con una función compatible",
        "code": "",
        "steps": [
          "Selecciona un modelo de clasificación autorizado.",
          "Envía un texto de prueba mediante la función SQL o API soportada.",
          "Guarda etiqueta y versión de modelo y compáralas con un ejemplo etiquetado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una etiqueta o respuesta del modelo y un registro de evaluación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/embeddings-y-ai-search",
    "remember": "Similitud vectorial no significa igualdad ni relevancia garantizada.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/embeddings-y-ai-search/1",
        "title": "Indexar descripciones de productos",
        "code": "",
        "steps": [
          "Crea un dataset de productos con texto descriptivo e ID único.",
          "Configura embeddings e índice AI Search compatible.",
          "Busca «monitor para oficina» y revisa los IDs recuperados."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Lista de productos ordenados por relevancia según índice y modelo; valida manualmente la pertinencia.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/rag",
    "remember": "RAG reduce algunas alucinaciones, pero no las elimina.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/rag/1",
        "title": "Responder con políticas de devolución",
        "code": "",
        "steps": [
          "Divide documentos de prueba en fragmentos con referencia de origen.",
          "Indexa y recupera fragmentos relevantes a una pregunta.",
          "Pasa esos fragmentos al modelo y pide citar la fuente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una respuesta con referencias verificables si la recuperación y generación son correctas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/agentes-y-tool-calling",
    "remember": "Valida argumentos y permisos antes de ejecutar una acción.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/agentes-y-tool-calling/1",
        "title": "Diseñar una herramienta de consulta de ventas",
        "code": "",
        "steps": [
          "Expón una función de solo lectura con parámetro de estado validado.",
          "Permite al agente consultarla para responder sobre pedidos.",
          "Rechaza argumentos ajenos a la lista admitida."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Para completed se obtiene 6; una solicitud inválida no ejecuta SQL arbitrario.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/evaluacion-costos-y-unity-gateway",
    "remember": "Una métrica de calidad no sustituye controles de acceso.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/evaluacion-costos-y-unity-gateway/1",
        "title": "Evaluar un conjunto de preguntas",
        "code": "",
        "steps": [
          "Prepara preguntas con respuestas SQL de referencia.",
          "Ejecuta el modelo autorizado y registra calidad, latencia y uso.",
          "Revisa casos incorrectos y límites del endpoint/gateway."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Reporte de calidad y consumo, sin afirmar que la evaluación garantiza todas las respuestas futuras.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/inteligencia-artificial-generativa/databricks-apps",
    "remember": "No delegues privilegios de escritura innecesarios a una app de consulta.",
    "examples": [
      {
        "id": "databricks/inteligencia-artificial-generativa/databricks-apps/1",
        "title": "Publicar una app de métricas",
        "code": "",
        "steps": [
          "Crea una app de prueba con una interfaz para ventas completadas.",
          "Asocia el warehouse y configura acceso mínimo a la tabla.",
          "Despliega y prueba como usuario autorizado."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La app muestra 950 para el dataset de referencia; un usuario sin permisos no obtiene acceso no autorizado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
