// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/definicion",
    "remember": "El dibujo de izquierda a derecha no garantiza un orden temporal entre ramas independientes.",
    "examples": [
      {
        "id": "alteryx/control-de-ejecucion-y-depuracion/definicion/1",
        "title": "Evitar colisión de archivos",
        "code": "",
        "steps": [
          "Crea dos ramas que escriben archivos distintos; inspecciona mensajes de ambas al ejecutar.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Ambas salidas se generan; no presupongas cuál termina primero.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/block-until-done",
    "remember": "No es un orquestador universal de ramas independientes.",
    "note": "Consulta restricciones con AMP y herramientas downstream.",
    "examples": [
      {
        "id": "alteryx/control-de-ejecucion-y-depuracion/block-until-done/1",
        "title": "Escribir y luego leer",
        "code": "",
        "steps": [
          "Conecta un flujo pequeño a Block Until Done; salida 1 a Output Data de prueba y salida 2 a una etapa que depende de esa escritura; valida en mensajes.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La primera salida se procesa antes de la segunda según el comportamiento documentado del motor.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/control-container",
    "remember": "No confundir con Tool Container, que organiza visualmente.",
    "note": "Requiere AMP y versión compatible.",
    "examples": [
      {
        "id": "alteryx/control-de-ejecucion-y-depuracion/control-container/1",
        "title": "Encadenar dos etapas",
        "code": "",
        "steps": [
          "En AMP coloca exportación de clientes en un Control Container; conecta su salida de control al contenedor de validación.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La segunda etapa se habilita tras la señal de la primera.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/detour-y-detour-end",
    "remember": "No son equivalentes a Filter, que divide registros.",
    "examples": [
      {
        "id": "alteryx/control-de-ejecucion-y-depuracion/detour-y-detour-end/1",
        "title": "Elegir ruta de prueba",
        "code": "",
        "steps": [
          "Text Input x=1 → Detour; rama A Formula x=[x]+1 y rama B x=[x]+10; Detour End.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Salida 2 o 11 según ruta configurada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/throttle-y-runner",
    "remember": "Limitar velocidad no asegura éxito de un servicio externo.",
    "examples": [
      {
        "id": "alteryx/control-de-ejecucion-y-depuracion/throttle-y-runner/1",
        "title": "Limitar un lote",
        "code": "",
        "steps": [
          "Text Input con 20 filas; Throttle a 5 registros/segundo; Browse.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Las 20 filas pasan con velocidad limitada; tiempo exacto variable.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/control-de-ejecucion-y-depuracion/workflow-configuration-constants-y-events",
    "remember": "Las constantes son parámetros, no columnas del flujo.",
    "note": "Usa sintaxis insertada por el editor; eventos dependen de permisos y entorno.",
    "examples": [
      {
        "id": "alteryx/control-de-ejecucion-y-depuracion/workflow-configuration-constants-y-events/1",
        "title": "Usar una constante",
        "code": "",
        "steps": [
          "Crea User.Region con valor Mexico; en Formula usa el selector de constantes para asignarla a una columna de clientes.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La nueva columna contiene Mexico en 6 filas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
