---
titulo: json()
orden: 30
busqueda:
  - response.json
  - dict
  - list
plantilla: curso
---

## Explicación

Interpreta el cuerpo como JSON y devuelve objetos Python.

## Ejemplo [1] · Leer los registros de una página

```python probar
with demo() as c:
    r = c.get("/pedidos")
    r.raise_for_status()
    print([x["id"] for x in r.json()["items"]])
```

No comprueba automáticamente que el estado sea exitoso.

### Resultado

`[1, 2]`.

## Para recordar

No comprueba automáticamente que el estado sea exitoso.
