// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/definicion",
    "remember": "Mide antes y después sobre los mismos datos.",
    "examples": [
      {
        "id": "alteryx/rendimiento-y-dependencias/definicion/1",
        "title": "Reducir columnas temprano",
        "code": "",
        "steps": [
          "Compara pedidos → Select order_id,amount → Summarize frente a flujo que conserva 5 columnas hasta el final.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La suma de amount es 1800 en ambos; tiempo y memoria dependen de los datos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/amp-y-original-engine",
    "remember": "No presupongas que el orden de un resultado de Join es estable.",
    "note": "Rank y Control Container requieren AMP; usa Engine Compatibility Mode cuando proceda.",
    "examples": [
      {
        "id": "alteryx/rendimiento-y-dependencias/amp-y-original-engine/1",
        "title": "Comparar motores",
        "code": "",
        "steps": [
          "Ejecuta clientes/pedidos Join con cada motor disponible; añade Sort por order_id al resultado J.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas en ambos y orden explícito 101–108 tras Sort.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/performance-profiling-y-memoria",
    "remember": "El mayor tiempo de una herramienta no siempre es el cuello de botella global.",
    "examples": [
      {
        "id": "alteryx/rendimiento-y-dependencias/performance-profiling-y-memoria/1",
        "title": "Medir un flujo",
        "code": "",
        "steps": [
          "En Workflow Configuration activa Performance Profiling si está disponible; ejecuta un Join y revisa mensajes.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se muestran tiempos por herramienta según motor/configuración.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/cache-and-run-workflow",
    "remember": "Invalida caché si cambia origen o lógica previa.",
    "examples": [
      {
        "id": "alteryx/rendimiento-y-dependencias/cache-and-run-workflow/1",
        "title": "Reutilizar entrada",
        "code": "",
        "steps": [
          "En un flujo clientes → Select → Filter, usa Cache and Run Workflow en Select cuando esté habilitado; cambia Filter.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Puedes probar el filtro sin releer la etapa cacheada mientras siga válida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/rutas-y-workflow-dependencies",
    "remember": "Una ruta local de usuario puede no existir en Server.",
    "examples": [
      {
        "id": "alteryx/rendimiento-y-dependencias/rutas-y-workflow-dependencies/1",
        "title": "Mover un proyecto",
        "code": "",
        "steps": [
          "Guarda clientes.csv junto a clientes.yxmd, configura ruta relativa y copia ambos a otra carpeta; abre y ejecuta.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El flujo lee 6 filas desde la nueva carpeta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/rendimiento-y-dependencias/packaging-y-plantillas",
    "remember": "Empaquetar no garantiza incluir conexiones ni credenciales.",
    "examples": [
      {
        "id": "alteryx/rendimiento-y-dependencias/packaging-y-plantillas/1",
        "title": "Compartir proceso",
        "code": "",
        "steps": [
          "Exporta un flujo de clientes como YXZP incluyendo clientes.csv; importa en carpeta de prueba.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El proceso y archivo incluido pueden abrirse y ejecutarse si no faltan dependencias.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
