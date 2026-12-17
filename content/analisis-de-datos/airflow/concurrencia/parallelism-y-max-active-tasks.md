---
titulo: Parallelism y max_active_tasks
orden: 20
busqueda:
  - Parallelism y max_active_tasks
  - Concurrencia y capacidad
  - Limitar tareas del flujo
plantilla: curso
---

## Explicación

parallelism limita capacidad global por scheduler; max_active_tasks limita instancias en ejecución de un DAG entre sus runs.

## Ejemplo [1] · Limitar tareas del flujo

```python
# En el encabezado: max_active_tasks=2
for i in range(4):
    EmptyOperator(task_id=f"carga_{i}")
```

Comprueba el límite global con airflow config get-value core parallelism.

### Resultado

Como máximo dos instancias de este DAG en ejecución simultánea según el límite.

## Para recordar

Los límites actúan conjuntamente con el executor y pools.
