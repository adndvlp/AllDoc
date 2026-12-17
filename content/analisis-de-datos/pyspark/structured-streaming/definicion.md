---
titulo: Structured Streaming
orden: 10
busqueda:
  - Structured Streaming
  - crear un flujo de prueba
  - structured streaming
plantilla: curso
---

## Explicación

Structured Streaming procesa continuamente fuentes no acotadas utilizando operaciones DataFrame incrementales y un motor que normalmente ejecuta micro-batches.

## Ejemplo [1] · Crear un flujo de prueba

```python
stream = spark.readStream.format("rate").option("rowsPerSecond",2).load()
print(stream.isStreaming)
stream.printSchema()
```

### Resultado

True; timestamp timestamp y value long. No se ha iniciado la consulta.

## Para recordar

Una consulta de streaming se inicia con writeStream.start(), no con show().
