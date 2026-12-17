---
titulo: Estado y operación de streaming
orden: 10
busqueda:
  - Estado y operación de streaming
  - persistir una salida de streaming
  - estado y operacion streaming
plantilla: curso
---

## Explicación

Las operaciones con estado mantienen información entre micro-batches; el checkpoint conserva progreso y estado necesario para recuperación según la consulta.

## Ejemplo [1] · Persistir una salida de streaming

```python
s = spark.readStream.schema("id INT, amount INT").json(str(base / "events"))
q = s.writeStream.format("parquet").option("path",str(base / "stream_out")).option("checkpointLocation",str(base / "stream_cp")).trigger(availableNow=True).start()
q.awaitTermination()
print(spark.read.parquet(str(base / "stream_out")).count())
```

### Resultado

2 filas; reiniciar con el mismo checkpoint y sin nuevos archivos no debería añadir registros.

## Para recordar

No reutilices checkpoints entre consultas incompatibles.
