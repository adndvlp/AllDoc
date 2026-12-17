---
titulo: Run history, logs, notificaciones e integración
orden: 70
busqueda:
  - run history
  - logs
  - notifications
  - Airflow
  - jobs API
plantilla: curso
---

## Explicación

El historial muestra tiempos, resultados y errores; las notificaciones alertan a responsables. Jobs puede iniciarse desde API o un orquestador externo.

## Ejemplo [1] · Inspeccionar un fallo de job

1. Abre Runs y selecciona una ejecución fallida.
2. Abre la tarea con error y revisa su salida.
3. Configura una notificación de fallo a un destino autorizado.

### Resultado

Se identifica la tarea causante y se configura el aviso para futuras ejecuciones.

## Para recordar

Registra run_id para rastrear una ejecución.
