---
titulo: Jobs, stages y tasks
orden: 20
busqueda:
  - Jobs
  - stages y tasks
  - consultar una ejecución
  - arquitectura y ejecucion
plantilla: curso
---

## Explicación

Una acción puede generar uno o varios jobs; los jobs se dividen en stages y cada stage ejecuta tasks sobre particiones.

## Ejemplo [1] · Consultar una ejecución

```python
orders.groupBy("status").count().show()
print(spark.sparkContext.uiWebUrl)
```

### Resultado

Dos grupos: completed=5, cancelled=1. La URL de Spark UI permite inspeccionar jobs y stages.

## Para recordar

Una task procesa normalmente una partición en un stage.

## Nota

La cantidad exacta de jobs depende del plan y AQE.
