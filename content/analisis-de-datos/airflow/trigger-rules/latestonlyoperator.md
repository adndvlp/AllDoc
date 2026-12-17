---
titulo: LatestOnlyOperator
orden: 70
busqueda:
  - LatestOnlyOperator
  - Trigger rules y ramas
  - Evitar enviar reportes históricos
plantilla: curso
---

## Explicación

Omite tareas dependientes en ejecuciones programadas que no son la más reciente según su lógica temporal.

## Ejemplo [1] · Evitar enviar reportes históricos

```python
from airflow.providers.standard.operators.latest_only import LatestOnlyOperator
# En el encabezado: schedule="@daily", catchup=True
LatestOnlyOperator(task_id="latest") >> EmptyOperator(task_id="notificar")
```

Los runs manuales no se comportan igual que los programados.

### Resultado

En runs históricos no recientes, notificar puede quedar skipped.

## Para recordar

Úsalo para acciones que no deben repetirse en runs históricos.
