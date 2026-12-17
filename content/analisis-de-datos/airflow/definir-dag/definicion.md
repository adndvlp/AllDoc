---
titulo: Definir un DAG
orden: 10
busqueda:
  - Definición
  - Definir un DAG
  - Crear un DAG manual completo
plantilla: curso
---

## Explicación

DAG() contiene las tareas, programación y parámetros que describen un flujo.

## Ejemplo [1] · Crear un DAG manual completo

```python
from airflow.sdk import DAG
from airflow.providers.standard.operators.empty import EmptyOperator
import pendulum
with DAG("ventas_manual", start_date=pendulum.datetime(2026,9,1,tz="UTC"), schedule=None, catchup=False):
    EmptyOperator(task_id="inicio")
```

Guarda el bloque completo al nivel superior en su propio archivo.

### Resultado

Aparece ventas_manual con una tarea y sin programación automática.

## Para recordar

El dag_id debe ser único dentro del entorno.
