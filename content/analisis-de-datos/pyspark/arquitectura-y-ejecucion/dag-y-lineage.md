---
titulo: DAG y lineage
orden: 40
busqueda:
  - DAG y lineage
  - examinar dependencias
  - arquitectura y ejecucion
plantilla: curso
---

## Explicación

Spark representa las dependencias del procesamiento mediante un grafo dirigido sin ciclos (DAG); el lineage registra cómo reconstruir datos perdidos.

## Ejemplo [1] · Examinar dependencias

```python
orders.groupBy("customer_id").count().explain()
```

### Resultado

El plan incluye una agregación y normalmente un intercambio de particiones.

## Para recordar

El plan no es una lista de bucles Python.
