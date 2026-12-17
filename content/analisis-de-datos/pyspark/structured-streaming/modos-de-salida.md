---
titulo: Modos de salida
orden: 30
busqueda:
  - Modos de salida
  - publicar un total acumulado
  - structured streaming
plantilla: curso
---

## Explicación

append publica filas nuevas finalizadas; update publica filas modificadas; complete publica toda la tabla de resultados. No todas las combinaciones de operación y sink son compatibles.

## Ejemplo [1] · Publicar un total acumulado

```python
stream = spark.readStream.schema("id INT, amount INT").json(str(base / "events"))
q = stream.agg(F.sum("amount").alias("total")).writeStream.format("memory").queryName("stream_total").outputMode("complete").trigger(availableNow=True).start()
q.awaitTermination()
spark.table("stream_total").show()
```

### Resultado

total=300.

## Para recordar

Elige modo según la semántica del destino y el estado de la consulta.

## Nota

Usa una sesión limpia o un nombre nuevo; no es un destino de producción.
