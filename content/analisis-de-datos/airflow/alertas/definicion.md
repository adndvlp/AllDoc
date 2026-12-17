---
titulo: Callbacks, notificaciones y alertas
orden: 10
busqueda:
  - Definición
  - Callbacks, notificaciones y alertas
  - Registrar un fallo
plantilla: curso
---

## Explicación

Los callbacks reaccionan a eventos de ejecución, como fallos y reintentos; los notifiers permiten reutilizar integraciones de alertas.

## Ejemplo [1] · Registrar un fallo

```python
def avisar(context):
    logging.error("Falló %s", context["task_instance"].task_id)
@task(on_failure_callback=avisar, retries=0)
def cargar():
    raise RuntimeError("fallo de prueba")
cargar()
```

Los errores del callback se buscan en logs del componente correspondiente; cambios manuales de estado no disparan todos los callbacks.

### Resultado

Se invoca avisar al fallar la tarea durante ejecución.

## Para recordar

No confundas un callback con una tarea del grafo.
