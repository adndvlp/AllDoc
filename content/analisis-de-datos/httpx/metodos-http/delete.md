---
titulo: DELETE
orden: 60
busqueda:
  - httpx.delete
  - eliminar
plantilla: curso
---

## Explicación

DELETE solicita eliminar la asociación del recurso con su URI.

## Ejemplo [1] · Solicitar eliminación

```python probar
with demo() as c:
    r = c.delete("/pedidos/2")
    print(r.status_code, r.content)
```

Una respuesta 204 no tiene cuerpo JSON.

### Resultado

`204 b''`.

## Para recordar

Una respuesta 204 no tiene cuerpo JSON.
