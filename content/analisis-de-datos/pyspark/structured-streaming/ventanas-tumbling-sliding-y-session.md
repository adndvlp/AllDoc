---
titulo: Ventanas tumbling, sliding y session
orden: 60
busqueda:
  - Ventanas tumbling
  - sliding y session
  - definir ventanas deslizantes
  - structured streaming
plantilla: curso
---

## Explicación

Tumbling usa intervalos fijos sin solapamiento; sliding permite solapamiento; session agrupa eventos separados por menos de un intervalo de inactividad.

## Ejemplo [1] · Definir ventanas deslizantes

```python
s = spark.readStream.format("rate").load()
s.groupBy(F.window("timestamp","10 minutes","5 minutes")).count().printSchema()
```

### Resultado

window con start/end y count. Un evento pertenece a dos ventanas de 10 minutos que comienzan cada 5 minutos.

## Para recordar

Un evento puede contar en varias ventanas sliding; no sumes indiscriminadamente sus resultados.
