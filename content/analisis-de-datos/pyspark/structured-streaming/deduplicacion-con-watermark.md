---
titulo: Deduplicación con watermark
orden: 80
busqueda:
  - Deduplicación con watermark
  - deduplicar identificadores de eventos
  - structured streaming
plantilla: curso
---

## Explicación

`dropDuplicatesWithinWatermark()` elimina duplicados por claves dentro del horizonte de watermark; el estado no crece indefinidamente para eventos antiguos.

## Ejemplo [1] · Deduplicar identificadores de eventos

```python
s = spark.readStream.format("rate").load()
d = s.withWatermark("timestamp","10 minutes").dropDuplicatesWithinWatermark(["value"])
print(d.isStreaming)
```

### Resultado

True; se construye un flujo deduplicado por value.

## Para recordar

La deduplicación ilimitada en streaming puede acumular mucho estado.

## Nota

Disponible desde Spark 3.5. La fuente rate ya genera valores únicos; úsala para observar estructura, no para simular duplicados.
