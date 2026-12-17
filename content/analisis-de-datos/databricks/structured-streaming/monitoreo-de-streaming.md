---
titulo: Monitoreo de streaming
orden: 80
busqueda:
  - lastProgress
  - throughput
  - latency
  - backlog
plantilla: curso
---

## Explicación

El progreso de una consulta expone filas recibidas, velocidades y tiempos; los jobs/pipelines muestran fallos y métricas de backlog cuando están disponibles.

## Ejemplo [1] · Consultar progreso de una ejecución

```python
print(q.lastProgress)
```

### Resultado

Un diccionario de progreso de la última actualización, o None si aún no existe.

## Para recordar

Distingue una fuente sin eventos de un flujo atrasado.

## Nota

Usa q del ejemplo readStream/writeStream; no todos los campos aparecen en todos los entornos.
