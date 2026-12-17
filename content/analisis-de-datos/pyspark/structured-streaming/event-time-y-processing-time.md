---
titulo: Event time y processing time
orden: 50
busqueda:
  - Event time y processing time
  - crear una ventana por evento
  - structured streaming
plantilla: curso
---

## Explicación

Event time es cuándo sucedió el evento; processing time es cuándo Spark lo procesa. Las ventanas temporales suelen basarse en event time.

## Ejemplo [1] · Crear una ventana por evento

```python
s = spark.readStream.format("rate").load()
s.groupBy(F.window("timestamp","1 minute")).count().printSchema()
```

### Resultado

Columnas window (struct start/end) y count long; todavía no hay ejecución.

## Para recordar

No confundas timestamp de ingestión con el de ocurrencia.
