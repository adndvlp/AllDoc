---
titulo: Retries, speculative execution y event logs
orden: 40
busqueda:
  - Retries
  - speculative execution y event logs
  - consultar límites de reintento
  - recursos y observabilidad
plantilla: curso
---

## Explicación

Spark puede reintentar tareas fallidas; la ejecución especulativa duplica tareas lentas bajo condiciones configuradas. Los event logs permiten revisar ejecuciones en History Server.

## Ejemplo [1] · Consultar límites de reintento

```python
print(spark.sparkContext.getConf().get("spark.task.maxFailures","4"))
print(spark.sparkContext.getConf().get("spark.speculation","false"))
```

### Resultado

4 y false como valores de referencia si no se configuraron; el comportamiento local puede diferir.

## Para recordar

Las tareas con efectos externos deben tolerar reintentos.
