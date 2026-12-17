---
titulo: Retries, timeouts y repair runs
orden: 50
busqueda:
  - retry
  - timeout
  - repair run
  - failure
plantilla: curso
---

## Explicación

Retries reintenta fallos; timeout limita duración; repair run permite reparar ejecuciones elegibles sin repetir necesariamente las tareas exitosas.

## Ejemplo [1] · Reparar una tarea fallida

1. Crea un job con dos tareas dependientes y provoca un error controlado en la segunda.
2. Corrige el notebook.
3. Usa Repair run y revisa qué tareas se repiten.

### Resultado

Se completa la ejecución reparada según dependencias y configuración.

## Para recordar

Un retry seguro requiere tareas idempotentes.
