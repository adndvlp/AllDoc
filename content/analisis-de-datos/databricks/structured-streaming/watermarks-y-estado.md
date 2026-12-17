---
titulo: Watermarks y estado
orden: 50
busqueda:
  - withWatermark
  - stateful
  - late data
  - state store
plantilla: curso
---

## Explicación

Un watermark permite limitar el estado asociado a eventos tardíos en operaciones compatibles. Las consultas stateful conservan información entre microbatches; las stateless no necesitan ese estado.

## Ejemplo [1] · Definir una agregación con tolerancia a retrasos

```python
s=spark.readStream.format('rate').load()
conteos=s.withWatermark('timestamp','10 minutes').groupBy(F.window('timestamp','5 minutes')).count()
print(conteos.isStreaming)
```

### Resultado

True; el plan define ventanas y watermark, sin iniciar una consulta.

## Para recordar

El retraso configurado no garantiza aceptar todos los eventos más tardíos.

## Nota

Para escribir resultados usa un destino y modo compatibles con agregaciones de streaming.
