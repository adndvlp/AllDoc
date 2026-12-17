---
titulo: data
orden: 30
busqueda:
  - form
  - formulario
  - urlencoded
plantilla: curso
---

## Explicación

Codifica campos de formulario, normalmente como application/x-www-form-urlencoded.

## Ejemplo [1] · Enviar campos de formulario

```python probar
with demo() as c:
    r = c.post("/echo", data={"cliente": "Ana", "importe": "800"})
    print(r.json()["body"])
```

No es lo mismo que JSON.

### Resultado

`cliente=Ana&importe=800`.

## Para recordar

No es lo mismo que JSON.
