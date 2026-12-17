---
titulo: Reprocesamiento y clearing
orden: 50
busqueda:
  - Reprocesamiento y clearing
  - DAG Runs, intervalos y backfill
  - Reejecutar solo la validación
plantilla: curso
---

## Explicación

Backfill crea runs según una política; clearing reinicia el estado de instancias existentes para que puedan volver a ejecutarse.

## Ejemplo [1] · Reejecutar solo la validación

1. Abre Grid y el run fallido.
2. Selecciona la tarea validar.
3. Pulsa Clear y revisa las opciones antes de confirmar.

Las opciones upstream/downstream amplían el alcance.

### Resultado

La instancia queda disponible para reejecución, sin crear por sí misma un nuevo run.

## Para recordar

No confundas reintentar una tarea con crear un run nuevo.
