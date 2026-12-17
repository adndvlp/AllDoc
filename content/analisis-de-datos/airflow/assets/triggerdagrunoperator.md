---
titulo: TriggerDagRunOperator
orden: 80
busqueda:
  - TriggerDagRunOperator
  - Assets y dependencias entre DAGs
  - Lanzar un reporte dependiente
plantilla: curso
---

## Explicación

Inicia otro DAG explícitamente y puede transmitir configuración.

## Ejemplo [1] · Lanzar un reporte dependiente

```python
from airflow.providers.standard.operators.trigger_dagrun import TriggerDagRunOperator
TriggerDagRunOperator(task_id="disparar", trigger_dag_id="ventas_manual", conf={"pais":"MX"}, wait_for_completion=False)
```

Crea antes ventas_manual de la ficha DAG; actívalo para que ejecute sus tareas.

### Resultado

Se crea un run en ventas_manual si el DAG destino existe.

## Para recordar

El DAG destino debe existir; iniciar no significa esperar su finalización.
