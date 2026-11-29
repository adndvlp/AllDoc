// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/definicion",
    "remember": "El usuario que diseña no necesariamente es la identidad que ejecuta.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/definicion/1",
        "title": "Publicar flujo de prueba",
        "code": "",
        "steps": [
          "En un Server autorizado, guarda un flujo Text Input clientes → Summarize Count y ejecútalo desde Server UI.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Job exitoso con 6 si licencia, recursos y permisos son correctos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/controller-worker-y-job-queue",
    "remember": "Un trabajo en cola aún no está ejecutándose.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/controller-worker-y-job-queue/1",
        "title": "Observar ejecución",
        "code": "",
        "steps": [
          "En ambiente de pruebas envía un workflow corto y consulta su estado en la interfaz administrativa autorizada.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se observa transición de cola/ejecución a estado final si el sistema está operativo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/scheduling-y-zonas-horarias",
    "remember": "Define zona horaria, dependencias y política de solapamiento.",
    "note": "No se crea ningún schedule desde estos apuntes.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/scheduling-y-zonas-horarias/1",
        "title": "Programar conteo",
        "code": "",
        "steps": [
          "Publica un flujo de prueba que cuenta clientes; crea schedule de una ejecución futura en entorno autorizado.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se registra ejecución programada; al correr exitosamente genera 6.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/collections-roles-y-permisos",
    "remember": "Compartir workflow no garantiza acceso a las conexiones subyacentes.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/collections-roles-y-permisos/1",
        "title": "Compartir solo lectura",
        "code": "",
        "steps": [
          "En Server de pruebas crea colección, agrega workflow de conteo y concede a cuenta de prueba permiso mínimo para verlo/ejecutarlo según política.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "La cuenta puede acceder a las funciones permitidas, no a las restringidas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/credenciales-y-run-as",
    "remember": "Prueba con la identidad real del worker, no solo con tu cuenta local.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/credenciales-y-run-as/1",
        "title": "Validar ruta compartida",
        "code": "",
        "steps": [
          "Configura un workflow de prueba con un archivo accesible por identidad de ejecución autorizada; ejecútalo en Server.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Lee el archivo si permisos y ruta son correctos; de otro modo registra error de acceso.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/server-api-monitoreo-y-logs",
    "remember": "Usa endpoints y autenticación de la versión instalada.",
    "note": "No incluyas secretos ni asumas una URL de instalación.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/server-api-monitoreo-y-logs/1",
        "title": "Listar colecciones",
        "code": "",
        "steps": [
          "Con credencial de prueba y API v3 autorizada, realiza GET /v3/collections a la URL de Server documentada.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "JSON de colecciones accesibles o respuesta de autorización; no se fija cantidad.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/alteryx-server-y-automatizacion/gobernanza-despliegue-y-recuperacion",
    "remember": "Publica en pruebas antes de promover; conserva rollback verificable.",
    "examples": [
      {
        "id": "alteryx/alteryx-server-y-automatizacion/gobernanza-despliegue-y-recuperacion/1",
        "title": "Promover un cambio",
        "code": "",
        "steps": [
          "Versiona workflow de conteo, prueba resultado 6, publica versión aprobada a entorno de prueba y registra versión anterior.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Existe evidencia del resultado, versión desplegada y versión de retorno.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
