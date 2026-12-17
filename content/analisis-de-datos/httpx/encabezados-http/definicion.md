---
titulo: Encabezados HTTP
orden: 10
busqueda:
  - headers
  - encabezados
  - metadatos
plantilla: curso
---

## Explicación

Los headers son metadatos de una petición o respuesta, como el formato o las credenciales.

## Ejemplo [1] · Solicitar JSON

```python probar
with demo() as c:
    r = c.get("/echo", headers={"Accept": "application/json"})
    print(r.json()["accept"])
```

Los nombres de headers no distinguen mayúsculas.

### Resultado

`application/json`.

## Para recordar

Los nombres de headers no distinguen mayúsculas.
