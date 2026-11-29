// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/definicion",
    "remember": "Latitud y longitud son distintas; define sistema de coordenadas y unidades.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/definicion/1",
        "title": "Crear puntos de tiendas",
        "code": "",
        "steps": [
          "Con tiendas_geo del anexo, Create Points con longitude como X y latitude como Y.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 registros con objetos espaciales de punto.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/distance-y-spatial-info",
    "remember": "No mezcles distancias en millas con kilómetros.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/distance-y-spatial-info/1",
        "title": "Medir separación",
        "code": "",
        "steps": [
          "Crea puntos de tiendas_geo; Append Fields de las dos tiendas separadas; Distance en kilómetros entre sus campos espaciales.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Aproximadamente 11 km entre las dos ubicaciones.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/buffer-y-trade-area",
    "remember": "Un radio geométrico no equivale a tiempo de conducción.",
    "note": "Trade Area y tiempos de conducción pueden requerir paquetes de datos.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/buffer-y-trade-area/1",
        "title": "Crear zona de servicio",
        "code": "",
        "steps": [
          "Create Points tienda A → Buffer de 5 km.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Polígono alrededor de A; B queda fuera de esa zona.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/spatial-match-y-find-nearest",
    "remember": "Comprueba el predicado y las unidades; distancia mínima puede no ser accesibilidad real.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/spatial-match-y-find-nearest/1",
        "title": "Encontrar tiendas en área",
        "code": "",
        "steps": [
          "Crea buffer de 5 km alrededor de A; Spatial Match entre puntos de tiendas y polígono, relación punto dentro de polígono.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "A coincide; B no.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/poly-build-poly-split-generalize-y-smooth",
    "remember": "Simplificar cambia la precisión geométrica.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/poly-build-poly-split-generalize-y-smooth/1",
        "title": "Construir polígono",
        "code": "",
        "steps": [
          "Text Input cuatro vértices ordenados de cuadrado, Create Points, Poly-Build por id de polígono en modo Polygon.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Un polígono cuadrado; Poly-Split en puntos devuelve sus vértices según configuración.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/spatial-process-make-grid-y-heat-map",
    "remember": "El tamaño de celda o radio cambia la interpretación.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/spatial-process-make-grid-y-heat-map/1",
        "title": "Generar una cuadrícula",
        "code": "",
        "steps": [
          "Crea buffer de tienda A; Make Grid con tamaño de celda definido y geometría de entrada.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Celdas que cubren el área conforme a configuración; cantidad depende del método.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/geocoding-y-paquetes-de-datos",
    "remember": "Una dirección incompleta puede producir un resultado aproximado.",
    "note": "Requiere paquetes/servicios compatibles; no se garantiza cobertura en México.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/geocoding-y-paquetes-de-datos/1",
        "title": "Geocodificar dirección de prueba",
        "code": "",
        "steps": [
          "Usa dirección pública conocida de una zona cubierta y selecciona geocoder compatible; inspecciona campo de calidad.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Coordenadas y nivel de precisión si hay coincidencia.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/datos-espaciales-y-geograficos/allocate-demografia-y-calgary",
    "remember": "Son funcionalidades especializadas y dependientes de datos/licencia.",
    "note": "Demografía requiere paquete geográfico; Non Overlap Drivetime requiere datos de red compatibles.",
    "examples": [
      {
        "id": "alteryx/datos-espaciales-y-geograficos/allocate-demografia-y-calgary/1",
        "title": "Consultar índice Calgary",
        "code": "",
        "steps": [
          "Crea un conjunto de prueba id=1,2,3 con categoría A,A,B; Calgary Loader con índice de categoría; Calgary Input filtrando A.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "2 registros si el formato y el índice están correctamente configurados.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
