---
titulo: Excepciones de Airflow
orden: 90
busqueda:
  - Excepciones de Airflow
  - Extensiones y APIs
  - Omitir un lote vacío permitido
plantilla: curso
---

## Explicación

AirflowSkipException omite una tarea; AirflowFailException marca fallo sin seguir reintentando; excepciones ordinarias siguen la política de retries.

## Ejemplo [1] · Omitir un lote vacío permitido

```python
from airflow.exceptions import AirflowSkipException
@task
def opcional():
    raise AirflowSkipException("No hay nuevos pedidos")
opcional()
```

La regla de las tareas posteriores decide si continúan.

### Resultado

La tarea queda skipped.

## Para recordar

Usa skip para ausencia válida de trabajo, fail para un error definitivo.
