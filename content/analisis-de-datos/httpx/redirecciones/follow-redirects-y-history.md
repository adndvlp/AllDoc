---
titulo: follow_redirects y history
orden: 20
busqueda:
  - seguir redirects
  - historial
plantilla: curso
---

## Explicación

Activa el seguimiento automático y consulta `history` para ver las respuestas intermedias.

## Ejemplo [1] · Seguir una redirección

```python probar
with demo(follow_redirects=True) as c:
    r = c.get("/redirect")
    print(r.status_code, [h.status_code for h in r.history], r.url.path)
```

La URL de la última respuesta puede diferir de la inicial.

### Resultado

`200 [302] /pedidos/1`.

## Para recordar

La URL de la última respuesta puede diferir de la inicial.
