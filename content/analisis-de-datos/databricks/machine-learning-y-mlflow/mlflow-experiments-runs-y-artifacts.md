---
titulo: MLflow experiments, runs y artifacts
orden: 30
busqueda:
  - mlflow
  - experiment
  - start_run
  - log_param
  - log_metric
  - artifact
plantilla: curso
---

## Explicación

Un experiment reúne runs. Cada run puede guardar parámetros, métricas y artefactos, además de referencias al modelo.

## Ejemplo [1] · Registrar un experimento de prueba

```python
import mlflow
with mlflow.start_run(run_name='all_doc_demo'):
    mlflow.log_param('model','baseline')
    mlflow.log_metric('mae',2.5)
    mlflow.log_text('dataset de ejemplo','contexto.txt')
```

### Resultado

Un run con parámetro model=baseline, métrica mae=2.5 y artefacto contexto.txt.

## Para recordar

Registra también versión de datos y código cuando sea relevante.

## Nota

Configura un experimento con permisos; la métrica es ilustrativa, no medida de una evaluación real.
