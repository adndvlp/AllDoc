---
titulo: Métricas y alertas de infraestructura
orden: 40
busqueda:
  - Métricas y alertas de infraestructura
  - Observabilidad y diagnóstico
  - Definir una alerta por saturación
plantilla: curso
---

## Explicación

Airflow puede emitir métricas a sistemas como StatsD u OpenTelemetry; Prometheus/Grafana pueden visualizarlas mediante integraciones adecuadas.

## Ejemplo [1] · Definir una alerta por saturación

1. Habilita un backend de métricas según la guía de la versión.
2. Crea un panel de tareas queued y slots disponibles.
3. Configura alerta si la cola crece durante una ventana sostenida.

Los nombres de métricas y exportadores dependen de versión y despliegue.

### Resultado

El panel muestra presión de capacidad; la alerta se activa al superar el umbral elegido.

## Para recordar

Monitoriza latencia de planificación, duración, cola y capacidad de pools.
