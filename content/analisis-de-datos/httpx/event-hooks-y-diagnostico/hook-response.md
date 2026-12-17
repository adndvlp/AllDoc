---
titulo: Hook response
orden: 30
busqueda:
  - event_hooks response
  - validación
plantilla: curso
---

## Explicación

Se ejecuta al recibir la respuesta, antes de leer automáticamente el cuerpo. Puede centralizar raise_for_status.

## Ejemplo [1] · Validar todas las respuestas

```python probar
def validar(r):
    r.raise_for_status()
with demo(event_hooks={"response": [validar]}) as c:
    try:
        c.get("/status/404")
    except httpx.HTTPStatusError:
        print("error detectado")
```

Si necesitas el cuerpo en el hook llama a read o aread según el cliente.

### Resultado

`error detectado`.

## Para recordar

Si necesitas el cuerpo en el hook llama a read o aread según el cliente.
