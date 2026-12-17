---
titulo: Control y monitoreo
orden: 40
busqueda:
  - Control y monitoreo
  - consultar progreso de una consulta terminada
  - estado y operacion streaming
plantilla: curso
---

## Explicación

StreamingQuery expone isActive, lastProgress, recentProgress, status, awaitTermination, processAllAvailable y stop; StreamingQueryListener recibe eventos.

## Ejemplo [1] · Consultar progreso de una consulta terminada

```python
s = spark.readStream.schema("id INT, amount INT").json(str(base / "events"))
q = s.writeStream.format("memory").queryName("progress_demo").trigger(availableNow=True).start()
q.awaitTermination()
print(q.isActive)
print(q.lastProgress is not None)
```

### Resultado

False, True si se procesó un lote y se generó progreso.

## Para recordar

processAllAvailable es útil en pruebas con entradas finitas, no como espera indefinida de fuentes activas.

## Nota

Usa un nombre nuevo si se repite en la misma sesión.
