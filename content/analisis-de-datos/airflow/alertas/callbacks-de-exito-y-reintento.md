---
titulo: Callbacks de éxito y reintento
orden: 20
busqueda:
  - Callbacks de éxito y reintento
  - Callbacks, notificaciones y alertas
  - Registrar éxito
plantilla: curso
---

## Explicación

on_success_callback y on_retry_callback reaccionan a resultados distintos.

## Ejemplo [1] · Registrar éxito

```python
def ok(context):
    logging.info("Éxito: %s", context["task_instance"].task_id)
EmptyOperator(task_id="validar", on_success_callback=ok)
```

El callback no tiene nodo propio.

### Resultado

Se genera un mensaje de éxito al terminar la tarea.

## Para recordar

Un reintento no es todavía el fallo definitivo.
