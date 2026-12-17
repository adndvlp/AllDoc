---
titulo: Batch y streaming
orden: 50
busqueda:
  - Batch y streaming
  - distinguir dataframes
  - arquitectura y ejecucion
plantilla: curso
---

## Explicación

Batch procesa datos acotados; streaming procesa entradas que siguen llegando usando consultas incrementales.

## Ejemplo [1] · Distinguir DataFrames

```python
print(orders.isStreaming)
print(spark.readStream.format("rate").load().isStreaming)
```

### Resultado

`False`, `True`.

## Para recordar

Un DataFrame de streaming no se trata como una tabla finita.
