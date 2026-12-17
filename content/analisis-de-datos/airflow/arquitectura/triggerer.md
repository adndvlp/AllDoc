---
titulo: Triggerer
orden: 60
busqueda:
  - Triggerer
  - Arquitectura y componentes
  - Observar una espera diferible
plantilla: curso
---

## Explicación

Gestiona esperas asíncronas de tareas diferibles y comunica eventos de reanudación.

## Ejemplo [1] · Observar una espera diferible

1. Configura un sensor compatible con deferrable=True.
2. Dispara el DAG antes de que exista su recurso.
3. Observa Grid y luego crea el recurso.

Se necesita un triggerer activo y un sensor compatible.

### Resultado

La tarea puede pasar a deferred y reanudarse al cumplirse la condición.

## Para recordar

Una tarea deferred puede liberar su worker mientras espera.
