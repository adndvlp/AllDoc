// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/definicion",
    "remember": "Guarda como YXWZ y prueba la interfaz antes de compartir.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/definicion/1",
        "title": "Filtrar por país",
        "code": "",
        "steps": [
          "Crea app con clientes → Filter → Output Data; Text Box y Action que cambian el valor del filtro. Ejecuta app con Mexico.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Archivo de salida con Ana y Luis.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/drop-down-y-list-box",
    "remember": "Convierte las selecciones a una condición compatible sin concatenar entradas inseguras.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/drop-down-y-list-box/1",
        "title": "Elegir región",
        "code": "",
        "steps": [
          "Drop Down con Mexico, Spain, USA y Action sobre Filter. Ejecuta eligiendo Spain.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Marta y Sofia.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/text-box-numeric-up-down-y-date",
    "remember": "Valida tipos y límites de parámetros.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/text-box-numeric-up-down-y-date/1",
        "title": "Elegir monto mínimo",
        "code": "",
        "steps": [
          "Numeric Up Down con mínimo 0; Action actualiza umbral de Filter amount>=200; ejecuta con 300.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Pedidos 103,106,108.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/file-browse-y-folder-browse",
    "remember": "Las rutas deben ser accesibles al usuario o worker que ejecuta.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/file-browse-y-folder-browse/1",
        "title": "Elegir un CSV",
        "code": "",
        "steps": [
          "File Browse conectado por Action a Input Data; selecciona clientes.csv en la app.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 clientes leídos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/condition-y-error-message",
    "remember": "Valida entradas antes de iniciar cálculos.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/condition-y-error-message/1",
        "title": "Rechazar umbral",
        "code": "",
        "steps": [
          "Crea Text Box para monto y condición de interfaz que detecta entrada vacía; conecta Error Message con texto Monto requerido.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una entrada vacía impide ejecutar la app.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/interface-designer",
    "remember": "Prueba valores válidos e inválidos con Debug/Test.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/interface-designer/1",
        "title": "Probar interfaz",
        "code": "",
        "steps": [
          "Abre Interface Designer de la app por país, ejecuta prueba con USA y revisa salida.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "John aparece en el resultado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/analytic-apps-e-interfaz/check-box-radio-button-y-tree",
    "remember": "Conecta preguntas y acciones explícitamente a la configuración que modifican.",
    "examples": [
      {
        "id": "alteryx/analytic-apps-e-interfaz/check-box-radio-button-y-tree/1",
        "title": "Elegir incluir cancelados",
        "code": "",
        "steps": [
          "Crea una app con Check Box y Action que actualiza una condición de Filter para permitir todos los estados o solo completed.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Marcado para incluir todos: 8 pedidos; desmarcado: 6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
