---
titulo: Tiempo real y baja latencia
orden: 70
busqueda:
  - real-time
  - streaming
  - low latency
  - concurrency
plantilla: curso
---

## Explicación

El procesamiento de baja latencia reduce el tiempo entre evento y resultado. Las capacidades real-time, endpoints y compute de servicio tienen requisitos específicos.

## Ejemplo [1] · Definir prueba de latencia

1. Envía eventos con timestamp de origen a un flujo de prueba.
2. Registra el instante en que son consultables en destino.
3. Calcula la distribución de latencia y compara con el objetivo.

### Resultado

Se obtiene una medición reproducible de retraso, sin asumir que un producto garantiza una latencia fija.

## Para recordar

Mide latencia de extremo a extremo, no solo tiempo de SQL.
