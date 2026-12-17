---
titulo: Pools y pool_slots
orden: 40
busqueda:
  - Pools y pool_slots
  - Concurrencia y capacidad
  - Proteger una base de datos
plantilla: curso
---

## Explicación

Los pools reservan una cantidad de slots para recursos compartidos; pool_slots indica cuántos consume una tarea.

## Ejemplo [1] · Proteger una base de datos

```python
# Antes, en terminal: airflow pools set ventas_db 2 "Conexiones de laboratorio"
EmptyOperator(task_id="consulta_grande", pool="ventas_db", pool_slots=2)
EmptyOperator(task_id="consulta_pequena", pool="ventas_db")
```

Crea el pool antes de ejecutar el DAG.

### Resultado

Las dos tareas no pueden ocupar el pool simultáneamente.

## Para recordar

Un pool limita capacidad, no orden de dependencias.
