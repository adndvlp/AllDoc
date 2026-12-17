---
titulo: KubernetesPodOperator
orden: 110
busqueda:
  - KubernetesPodOperator
  - Integraciones y providers
  - Ejecutar un comando en un pod
plantilla: curso
---

## Explicación

Lanza un pod de Kubernetes como tarea, incluso con un executor diferente a KubernetesExecutor.

## Ejemplo [1] · Ejecutar un comando en un pod

```python
from airflow.providers.cncf.kubernetes.operators.pod import KubernetesPodOperator
KubernetesPodOperator(task_id="pod", name="alldoc-demo", namespace="airflow", image="python:3.11-slim", cmds=["python", "-c"], arguments=["print(5)"], get_logs=True)
```

Requiere provider cncf-kubernetes y namespace existente.

### Resultado

Se crea un pod que imprime 5 y termina si tiene permisos y acceso a la imagen.

## Para recordar

KubernetesPodOperator es una tarea; KubernetesExecutor es infraestructura de ejecución.
