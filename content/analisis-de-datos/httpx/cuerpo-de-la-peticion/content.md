---
titulo: content
orden: 40
busqueda:
  - bytes
  - XML
  - raw
  - texto
plantilla: curso
---

## Explicación

Envía texto, bytes o un iterable de bytes como contenido directo.

## Ejemplo [1] · Enviar CSV como cuerpo

```python probar
with demo() as c:
    r = c.post("/echo", content=b"id,importe\n1,800", headers={"Content-Type": "text/csv"})
    print(r.json()["content_type"])
```

Indica el Content-Type si el servidor lo requiere.

### Resultado

`text/csv`.

## Para recordar

Indica el Content-Type si el servidor lo requiere.
