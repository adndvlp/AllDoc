---
titulo: Tareas huérfanas y timeout de heartbeat
orden: 30
busqueda:
  - Tareas huérfanas y timeout de heartbeat
  - Observabilidad y diagnóstico
  - Diagnosticar una instancia running sin progreso
plantilla: curso
---

## Explicación

Una tarea puede perder contacto con su proceso de ejecución; el scheduler detecta instancias sin heartbeat según configuración y estado.

## Ejemplo [1] · Diagnosticar una instancia running sin progreso

1. Revisa logs del worker y el scheduler.
2. Comprueba si el proceso o pod sigue vivo y si reporta heartbeat.
3. Espera la reconciliación o aplica clearing selectivo tras comprobar efectos secundarios.

No borres metadatos ni fuerces éxito para ocultar el problema.

### Resultado

Se identifica si la instancia perdió su proceso o continúa ejecutándose.

## Para recordar

No confundas una tarea lenta con una tarea que dejó de reportar actividad.
