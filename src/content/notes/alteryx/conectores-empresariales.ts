// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/conectores-empresariales/definicion",
    "remember": "El catálogo no garantiza que un conector esté instalado, licenciado o autorizado.",
    "examples": [
      {
        "id": "alteryx/conectores-empresariales/definicion/1",
        "title": "Verificar una conexión",
        "code": "",
        "steps": [
          "Instala o habilita el conector compatible con un servicio de prueba y usa una cuenta con acceso de lectura.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se puede listar una fuente autorizada sin modificarla.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/conectores-empresariales/almacenamiento-cloud",
    "remember": "Asegura acceso tanto en Designer como en el worker.",
    "note": "Requiere cuenta, permisos y conector.",
    "examples": [
      {
        "id": "alteryx/conectores-empresariales/almacenamiento-cloud/1",
        "title": "Leer un CSV remoto",
        "code": "",
        "steps": [
          "Sube clientes.csv a una carpeta de pruebas de un servicio compatible; configura su conector Input y selecciona el archivo.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "6 filas de clientes.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/conectores-empresariales/crm-y-gestion-empresarial",
    "remember": "Consulta campos y paginación; verifica reglas de escritura.",
    "examples": [
      {
        "id": "alteryx/conectores-empresariales/crm-y-gestion-empresarial/1",
        "title": "Leer catálogo de prueba",
        "code": "",
        "steps": [
          "En un CRM de pruebas crea dos registros de clientes con ID único; usa su conector Input y selecciona ID y nombre.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 registros si el acceso y filtro son correctos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/conectores-empresariales/marketing-y-analitica-digital",
    "remember": "Dimensiones y métricas compatibles dependen de cada API.",
    "examples": [
      {
        "id": "alteryx/conectores-empresariales/marketing-y-analitica-digital/1",
        "title": "Extraer campaña",
        "code": "",
        "steps": [
          "En propiedad de pruebas con eventos conocidos configura GA4 Input para un rango fijo y una métrica de sesiones compatible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Tabla con dimensiones y métricas solicitadas; los conteos dependen de la propiedad.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/conectores-empresariales/bi-y-almacenes-de-datos",
    "remember": "No confundas publicar una tabla con crear un dashboard completo.",
    "examples": [
      {
        "id": "alteryx/conectores-empresariales/bi-y-almacenes-de-datos/1",
        "title": "Publicar resumen",
        "code": "",
        "steps": [
          "Summarize pedidos por status y Count; publica en destino BI de pruebas compatible.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Dataset con dos filas (completed 6, cancelled 2) si publicación exitosa.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/conectores-empresariales/automatizacion-externa",
    "remember": "Valida permisos y evita desencadenar acciones de producción durante pruebas.",
    "examples": [
      {
        "id": "alteryx/conectores-empresariales/automatizacion-externa/1",
        "title": "Enviar evento de prueba",
        "code": "",
        "steps": [
          "Configura un flujo externo que registre un identificador sin realizar otras acciones; conecta herramienta compatible y envía id=1.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El registro de prueba externo recibe 1 si la integración está autorizada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
