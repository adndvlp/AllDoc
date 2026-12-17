---
titulo: Timeout por petición
orden: 20
busqueda:
  - timeout=
  - None
plantilla: curso
---

## Explicación

`timeout` puede definirse al llamar una petición o como configuración del cliente.

## Ejemplo [1] · Cambiar tiempo para una petición

```python probar
with demo(timeout=5) as c:
    r = c.get("/pedidos/1", timeout=20)
    print(r.request.extensions["timeout"]["read"])
```

`None` desactiva los timeouts; evita usarlo sin motivo.

### Resultado

`20`.

## Para recordar

`None` desactiva los timeouts; evita usarlo sin motivo.
