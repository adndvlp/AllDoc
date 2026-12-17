---
titulo: readStream, writeStream y triggers
orden: 20
busqueda:
  - readStream
  - writeStream y triggers
  - procesar un archivo de entrada disponible
  - structured streaming
plantilla: curso
---

## Explicación

readStream declara fuente; writeStream configura destino, modo y trigger. availableNow procesa datos disponibles y termina si la fuente lo admite.

## Ejemplo [1] · Procesar un archivo de entrada disponible

```python
stream = spark.readStream.schema("id INT, amount INT").json(str(base / "events"))
q = stream.writeStream.format("memory").queryName("stream_demo").outputMode("append").trigger(availableNow=True).start()
q.awaitTermination()
spark.table("stream_demo").orderBy("id").show()
```

### Resultado

(1,100),(2,200) en memoria tras finalizar.

## Para recordar

Cada consulta persistente requiere su propio checkpoint; detén consultas de prueba.

## Nota

Usa una sesión limpia o un queryName nuevo si repites el ejemplo; el sink memory es solo para demostraciones.
