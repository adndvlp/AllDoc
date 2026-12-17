---
titulo: Grid y Graph
orden: 20
busqueda:
  - Grid y Graph
  - Interfaz, CLI y REST API
  - Localizar la causa de un fallo
plantilla: curso
---

## Explicación

Grid organiza estados por runs y tareas; Graph representa dependencias del flujo.

## Ejemplo [1] · Localizar la causa de un fallo

1. Abre un DAG con varias tareas.
2. En Grid selecciona un run fallido.
3. Abre Graph y localiza el antecedente failed.
4. Abre Logs de esa instancia.

upstream_failed no implica que el cuerpo de esa tarea haya corrido.

### Resultado

Se observa la dependencia que impide ejecutar las tareas posteriores.

## Para recordar

Usa Grid para historial y Graph para entender bloqueos.
