---
titulo: Structured Streaming
orden: 10
busqueda:
  - structured streaming
  - microbatch
  - streaming DataFrame
plantilla: curso
---

## Explicación

Structured Streaming ejecuta consultas incrementales sobre fuentes no acotadas usando DataFrames. Por defecto suele procesar microbatches y mantener progreso recuperable.

## Ejemplo [1] · Crear una fuente sintética de eventos

```python
s=spark.readStream.format('rate').option('rowsPerSecond',1).load()
print(s.isStreaming)
```

### Resultado

True; el esquema contiene timestamp y value.

## Para recordar

Una consulta streaming requiere una fuente y un destino compatibles.

## Nota

Usa compute con soporte de streaming; crear s no inicia aún la escritura.
