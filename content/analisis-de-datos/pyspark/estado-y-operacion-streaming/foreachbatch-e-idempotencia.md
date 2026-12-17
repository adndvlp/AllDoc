---
titulo: foreachBatch e idempotencia
orden: 30
busqueda:
  - foreachBatch e idempotencia
  - guardar cada lote en ruta propia
  - estado y operacion streaming
plantilla: curso
---

## Explicación

foreachBatch ejecuta una función por micro-batch con un DataFrame batch y batch_id. Permite destinos personalizados, incluyendo upsert.

## Ejemplo [1] · Guardar cada lote en ruta propia

```python
def write_batch(df,batch_id):
    df.write.mode("overwrite").parquet(str(base / "batches" / str(batch_id)))
s = spark.readStream.schema("id INT, amount INT").json(str(base / "events"))
q = s.writeStream.foreachBatch(write_batch).option("checkpointLocation",str(base / "batch_cp")).trigger(availableNow=True).start()
q.awaitTermination()
```

### Resultado

Se escriben los dos eventos en uno o más directorios de lote; reintentar el mismo lote reemplaza su ruta en lugar de duplicarla.

## Para recordar

Por defecto la escritura personalizada puede repetirse; deduplica por batch_id o por clave según el destino.

## Nota

Las garantías exactly-once dependen de fuente, checkpoint y sink; foreachBatch ofrece al menos una ejecución y exige diseñar idempotencia.
