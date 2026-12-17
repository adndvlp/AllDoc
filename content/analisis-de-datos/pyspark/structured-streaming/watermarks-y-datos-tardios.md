---
titulo: Watermarks y datos tardíos
orden: 70
busqueda:
  - Watermarks y datos tardíos
  - definir tolerancia y agregación
  - structured streaming
plantilla: curso
---

## Explicación

`withWatermark` establece un umbral basado en el tiempo de evento observado para acotar estado y permitir finalizar ciertas agregaciones.

## Ejemplo [1] · Definir tolerancia y agregación

```python
s = spark.readStream.format("rate").load()
s.withWatermark("timestamp","10 minutes").groupBy(F.window("timestamp","5 minutes")).count().printSchema()
```

### Resultado

Esquema de ventanas y conteos; al ejecutar, Spark podrá liberar estado de ventanas finalizadas según watermark.

## Para recordar

No es una promesa de aceptar todos los eventos más tardíos que el umbral; depende de operación y progreso.
