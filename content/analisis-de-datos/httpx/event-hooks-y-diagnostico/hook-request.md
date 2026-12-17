---
titulo: Hook request
orden: 20
busqueda:
  - event_hooks request
  - modificar header
plantilla: curso
---

## Explicación

El hook request se ejecuta antes de enviar la petición; recibe un Request.

## Ejemplo [1] · Agregar un encabezado de identificación

```python probar
def preparar(req):
    req.headers["X-App"] = "analisis"
with demo(event_hooks={"request": [preparar]}) as c:
    print(c.get("/echo").request.headers["X-App"])
```

Evita exponer información sensible en trazas.

### Resultado

`analisis`.

## Para recordar

Evita exponer información sensible en trazas.
