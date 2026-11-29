// Generado desde specs/alteryx.md por scripts/prepare-alteryx-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/definicion",
    "remember": "Un cluster es una agrupación estadística, no una categoría verdadera.",
    "note": "Requiere Predictive Tools.",
    "examples": [
      {
        "id": "alteryx/clustering-y-analisis-prescriptivo/definicion/1",
        "title": "Agrupar dos patrones",
        "code": "",
        "steps": [
          "Text Input x,y: 1,1;1,2;2,1;9,9;9,10;10,9. K-Centroids Cluster Analysis, k=2; Append Cluster.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se esperan dos grupos cercanos a cada nube; los IDs pueden intercambiarse.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/k-centroids-diagnostics-y-find-nearest-neighbors",
    "remember": "Escala las variables si sus unidades son diferentes.",
    "examples": [
      {
        "id": "alteryx/clustering-y-analisis-prescriptivo/k-centroids-diagnostics-y-find-nearest-neighbors/1",
        "title": "Buscar vecino",
        "code": "",
        "steps": [
          "Text Input referencias id/x: A/1,B/5,C/10 y consulta x=6; Find Nearest Neighbors con distancia euclidiana y k=1.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "B es el más cercano si se usa x sin otras variables.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/market-basket-y-reglas",
    "remember": "Soporte, confianza y lift describen asociación, no causalidad.",
    "examples": [
      {
        "id": "alteryx/clustering-y-analisis-prescriptivo/market-basket-y-reglas/1",
        "title": "Buscar productos conjuntos",
        "code": "",
        "steps": [
          "Text Input cestas: T1:A,B; T2:A,B; T3:A; T4:C, una fila por artículo; configura MB Rules con soporte mínimo 0.25 y confianza 0.5.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "A→B tiene soporte 0.5 y confianza 2/3 si usa esas definiciones y todas las cestas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/principal-components",
    "remember": "La escala y correlación determinan los componentes.",
    "examples": [
      {
        "id": "alteryx/clustering-y-analisis-prescriptivo/principal-components/1",
        "title": "Reducir variables redundantes",
        "code": "",
        "steps": [
          "Text Input x,y: 1,2;2,4;3,6;4,8; Principal Components sobre x e y.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Un componente explica prácticamente toda la variación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/optimization",
    "remember": "Define objetivo, coeficientes, restricciones y tipo de variables.",
    "note": "Requiere instalar herramientas prescriptivas; consulta el formato de entrada en la ayuda de la herramienta.",
    "examples": [
      {
        "id": "alteryx/clustering-y-analisis-prescriptivo/optimization/1",
        "title": "Optimizar presupuesto",
        "code": "",
        "steps": [
          "Configura problema lineal de prueba maximizar 3x+2y sujeto a x+y<=4, x<=2, x,y>=0; usa formato de entrada de Optimization.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Óptimo x=2,y=2, objetivo 10 si el solver encuentra solución.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/alteryx/clustering-y-analisis-prescriptivo/simulation-sampling-scoring-y-summary",
    "remember": "Fija semilla si quieres repetir escenarios; no interpretes simulación como observación.",
    "note": "Selecciona una distribución admitida por tu versión.",
    "examples": [
      {
        "id": "alteryx/clustering-y-analisis-prescriptivo/simulation-sampling-scoring-y-summary/1",
        "title": "Simular demanda",
        "code": "",
        "steps": [
          "Configura una variable de demanda con distribución discreta constante 100 o una distribución compatible de baja variación; usa 1000 muestras, evalúa ingresos con precio 10.",
          "Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Si la demanda es constante, ingresos 1000 en cada escenario; con variación, distribución de ingresos.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
