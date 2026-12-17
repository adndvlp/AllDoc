---
titulo: Setup y teardown
orden: 80
busqueda:
  - Setup y teardown
  - Trigger rules y ramas
  - Representar crear, usar y liberar recurso
plantilla: curso
---

## Explicación

Marcan tareas de preparación y limpieza para gestionar recursos de una ejecución.

## Ejemplo [1] · Representar crear, usar y liberar recurso

```python
s = EmptyOperator(task_id="crear").as_setup()
w = EmptyOperator(task_id="trabajo")
t = EmptyOperator(task_id="liberar").as_teardown(setups=s)
s >> w >> t
```

Son nodos ilustrativos; para recursos reales usa operadores adecuados y limpieza idempotente.

### Resultado

Airflow identifica crear como setup y liberar como teardown.

## Para recordar

La limpieza debe poder ejecutarse aunque falle el trabajo, si la preparación tuvo éxito.
