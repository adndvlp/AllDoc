---
titulo: ExternalTaskSensor
orden: 90
busqueda:
  - ExternalTaskSensor
  - Assets y dependencias entre DAGs
  - Esperar una carga diaria
plantilla: curso
---

## Explicación

Espera una ejecución o tarea de otro DAG asociada a una fecha lógica compatible.

## Ejemplo [1] · Esperar una carga diaria

```python
from airflow.providers.standard.sensors.external_task import ExternalTaskSensor
ExternalTaskSensor(task_id="esperar_carga", external_dag_id="ventas_diarias", external_task_id="carga", timeout=600, mode="reschedule")
```

Crea ventas_diarias con tarea carga y mismo calendario/fecha lógica; no uses dos triggers manuales arbitrarios.

### Resultado

Success si la instancia externa correspondiente termina success.

## Para recordar

Alinea los calendarios de productor y consumidor.
