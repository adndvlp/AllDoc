// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/definicion",
    "remember": "Instala solo conectores compatibles y utiliza credenciales gestionadas.",
    "note": "Requiere Python Tool disponible.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/definicion/1",
        "title": "Extender un cálculo",
        "code": "",
        "steps": [
          "Conecta pedidos a Python Tool y agrega una columna con el doble de amount mediante pandas; devuelve la tabla.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 filas; pedido 101 tiene doble=200.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/download-y-apis-http",
    "remember": "Comprueba el código HTTP antes de analizar el cuerpo; protege tokens.",
    "note": "Requiere red; la respuesta externa puede cambiar.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/download-y-apis-http/1",
        "title": "Leer JSON de prueba",
        "code": "",
        "steps": [
          "Text Input url=https://httpbin.org/json; Download GET; revisa encabezados y aplica JSON Parse a DownloadData si hay respuesta válida.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "HTTP 200 y campos del JSON de ejemplo si el servicio está disponible.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/python-tool",
    "remember": "El número de salida de Alteryx.write identifica el anchor.",
    "note": "Usa el entorno Python de Designer y las dependencias instaladas.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/python-tool/1",
        "title": "Filtrar con pandas",
        "code": "",
        "steps": [
          "Conecta pedidos al primer anchor de Python y ejecuta `from ayx import Alteryx; df = Alteryx.read(\"#1\"); Alteryx.write(df[df[\"status\"] == \"completed\"], 1)`.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas en salida 1.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/r-tool",
    "remember": "Usa los puentes de entrada y salida de Alteryx, no archivos intermedios innecesarios.",
    "note": "Requiere R Tool y entorno R compatible.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/r-tool/1",
        "title": "Contar pedidos",
        "code": "",
        "steps": [
          "Conecta pedidos al R Tool y ejecuta `d <- read.Alteryx(\"#1\"); write.Alteryx(data.frame(n=nrow(d)), 1)`.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una fila n=8.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/run-command",
    "remember": "Controla rutas, códigos de salida y permisos; no ejecutes texto no confiable.",
    "note": "Requiere ejecutable local autorizado.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/run-command/1",
        "title": "Crear archivo de prueba",
        "code": "",
        "steps": [
          "Crea un script local autorizado que escriba ok.txt con texto OK; configura Run Command para ejecutarlo y revisa el código de salida.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "ok.txt contiene OK si el proceso termina correctamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/blob-input-output-convert-y-base64",
    "remember": "Base64 es codificación, no cifrado.",
    "note": "Blob Input/Output sirven para leer y escribir bytes; comprueba el modo de conversión.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/blob-input-output-convert-y-base64/1",
        "title": "Codificar un texto",
        "code": "",
        "steps": [
          "Text Input txt=ABC → Base64 Encoder con campo txt.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "QUJD.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/json-schema",
    "remember": "Distingue JSON válido sintácticamente de JSON que cumple el contrato.",
    "note": "Disponibilidad según versión.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/json-schema/1",
        "title": "Validar campo obligatorio",
        "code": "",
        "steps": [
          "Prepara dos payloads {\"id\":1} y {}; usa esquema {\"type\":\"object\",\"required\":[\"id\"],\"properties\":{\"id\":{\"type\":\"integer\"}}} en JSON Schema.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Primer payload válido, segundo inválido según el esquema.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/sdk-xml-y-versionado",
    "remember": "No edites XML manualmente sin prueba de compatibilidad.",
    "note": "Las herramientas GitHub Commit y GitHub Get Last Commit requieren conexión autorizada; SDK requiere entorno de desarrollo.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/sdk-xml-y-versionado/1",
        "title": "Comparar cambios",
        "code": "",
        "steps": [
          "Guarda dos versiones de un workflow Filter cambiando umbral de 200 a 300; habilita XML View o compara YXMD en un diff local.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se identifica el cambio de configuración del filtro.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/api-output-y-server-api-tool",
    "remember": "El formato de integración depende del servicio y de la autenticación.",
    "note": "Requiere Server; no supone que API Output esté disponible en todos los contextos de ejecución.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/api-output-y-server-api-tool/1",
        "title": "Consultar recursos",
        "code": "",
        "steps": [
          "En Server de pruebas, configura Server API Tool con credencial autorizada y una operación de lectura de colecciones.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Devuelve las colecciones accesibles según permisos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/integraciones-y-desarrollo/jupyter-flow-y-apache-spark-code",
    "remember": "No son sustitutos universales de Python Tool ni In-DB.",
    "note": "Disponibilidad y configuración dependen del motor, versión y componentes instalados.",
    "examples": [
      {
        "id": "alteryx/integraciones-y-desarrollo/jupyter-flow-y-apache-spark-code/1",
        "title": "Comprobar ejecución de código",
        "code": "",
        "steps": [
          "En entorno compatible usa una entrada de prueba de 8 pedidos, ejecuta un conteo en el notebook o motor Spark autorizado y devuelve el conteo.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "8 si los registros se cargaron correctamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
