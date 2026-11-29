// Generado desde specs/databricks.md por scripts/prepare-databricks-notes.mjs.
export const notes = [
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/definicion",
    "remember": "No confundas métrica de entrenamiento con rendimiento en producción.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/definicion/1",
        "title": "Definir una evaluación de ejemplo",
        "code": "",
        "steps": [
          "Divide un dataset histórico etiquetado en entrenamiento y validación.",
          "Entrena un modelo de predicción con los datos de entrenamiento.",
          "Evalúa en validación y registra la métrica."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Una métrica de validación separada de la de entrenamiento.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/entrenamiento-evaluacion-e-inferencia",
    "remember": "Evita leakage: no uses información futura como variable de entrenamiento.",
    "note": "Ejemplo sintético de API, no evaluación estadística de un modelo real; requiere scikit-learn.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/entrenamiento-evaluacion-e-inferencia/1",
        "title": "Entrenar una regresión mínima",
        "language": "python",
        "code": "from sklearn.linear_model import LinearRegression\nm=LinearRegression().fit([[1],[2],[3]],[10,20,30])\nprint(round(m.predict([[4]])[0],2))",
        "hint": "",
        "textOutput": "40.00.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/mlflow-experiments-runs-y-artifacts",
    "remember": "Registra también versión de datos y código cuando sea relevante.",
    "note": "Configura un experimento con permisos; la métrica es ilustrativa, no medida de una evaluación real.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/mlflow-experiments-runs-y-artifacts/1",
        "title": "Registrar un experimento de prueba",
        "language": "python",
        "code": "import mlflow\nwith mlflow.start_run(run_name='all_doc_demo'):\n    mlflow.log_param('model','baseline')\n    mlflow.log_metric('mae',2.5)\n    mlflow.log_text('dataset de ejemplo','contexto.txt')",
        "hint": "",
        "textOutput": "Un run con parámetro model=baseline, métrica mae=2.5 y artefacto contexto.txt.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/model-registry-versiones-y-aliases",
    "remember": "Un alias puede cambiar: conserva la versión concreta en auditoría.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/model-registry-versiones-y-aliases/1",
        "title": "Promover una versión validada",
        "code": "",
        "steps": [
          "Registra un modelo de laboratorio en Unity Catalog con firma de entrada/salida.",
          "Valida una versión nueva con un dataset de prueba.",
          "Asigna un alias de despliegue a esa versión."
        ],
        "external": true,
        "hint": "",
        "textOutput": "El alias referencia la versión validada y puede actualizarse cuando exista otra aprobada.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/feature-engineering-y-feature-store",
    "remember": "Las features temporales deben calcularse con información disponible en el momento de predicción.",
    "note": "Para registrar como feature table, añade requisitos de claves y metadatos del servicio compatible.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/feature-engineering-y-feature-store/1",
        "title": "Preparar variables de cliente",
        "language": "sql",
        "code": "SELECT customer_id,COUNT(*) AS n,SUM(amount) AS monto FROM orders WHERE status='completed' AND order_date<DATE'2026-09-01' GROUP BY customer_id;",
        "hint": "",
        "textOutput": "(1,2,300).",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/automl-y-seleccion-de-modelos",
    "remember": "No uses datos de validación para seleccionar y evaluar indefinidamente sin una prueba final.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/automl-y-seleccion-de-modelos/1",
        "title": "Comparar candidatos de regresión",
        "code": "",
        "steps": [
          "Selecciona un dataset etiquetado y el objetivo numérico.",
          "Configura un experimento AutoML compatible con una métrica y presupuesto.",
          "Compara candidatos y valida el elegido en datos reservados."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Lista de candidatos con métricas, si la ejecución termina correctamente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/model-serving-y-endpoints",
    "remember": "Valida esquema, permisos y costos antes de publicar.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/model-serving-y-endpoints/1",
        "title": "Probar un endpoint de laboratorio",
        "code": "",
        "steps": [
          "Despliega una versión de modelo registrada en un endpoint de prueba.",
          "Envía una entrada conforme a su firma.",
          "Revisa el resultado y latencia desde la interfaz de prueba."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Respuesta de inferencia o error explícito de esquema/autenticación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "analisis-de-datos/databricks/machine-learning-y-mlflow/mlops-data-drift-y-model-drift",
    "remember": "El cambio de distribución no prueba por sí solo que el modelo empeoró.",
    "examples": [
      {
        "id": "databricks/machine-learning-y-mlflow/mlops-data-drift-y-model-drift/1",
        "title": "Detectar deterioro de un modelo",
        "code": "",
        "steps": [
          "Registra métricas y distribución de entradas en un periodo de referencia.",
          "Compara producción con la referencia y usa etiquetas reales cuando estén disponibles.",
          "Si hay deterioro confirmado, evalúa un candidato antes de promoverlo."
        ],
        "external": true,
        "hint": "",
        "textOutput": "Se distingue alerta de distribución, caída de calidad y decisión de reentrenamiento.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
