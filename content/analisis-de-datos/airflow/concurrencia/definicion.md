---
titulo: Concurrencia y capacidad
orden: 10
busqueda:
  - Definición
  - Concurrencia y capacidad
  - Limitar runs de un DAG
plantilla: curso
---

## Explicación

Airflow limita las tareas y runs simultáneos para proteger workers y servicios externos.

## Ejemplo [1] · Limitar runs de un DAG

```python
# En el encabezado: max_active_runs=1
EmptyOperator(task_id="cargar")
```

Útil para evitar escrituras concurrentes sobre el mismo recurso.

### Resultado

Solo un run activo del DAG a la vez según el límite.

## Para recordar

Elegible no significa que haya capacidad disponible.
