---
titulo: ShortCircuitOperator
orden: 60
busqueda:
  - ShortCircuitOperator
  - Trigger rules y ramas
  - Omitir publicación si no hay filas
plantilla: curso
---

## Explicación

Omite tareas posteriores cuando una condición devuelve falso.

## Ejemplo [1] · Omitir publicación si no hay filas

```python
from airflow.providers.standard.operators.python import ShortCircuitOperator
a = ShortCircuitOperator(task_id="hay_datos", python_callable=lambda: False)
a >> EmptyOperator(task_id="publicar")
```

También existe @task.short_circuit; ignore_downstream_trigger_rules controla alcance del salto.

### Resultado

hay_datos termina success; publicar queda skipped.

## Para recordar

Sirve para detener un camino sin considerarlo un error de ejecución.
