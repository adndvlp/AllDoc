---
titulo: json
orden: 20
busqueda:
  - diccionario
  - JSON
  - post
plantilla: curso
---

## Explicación

Serializa un objeto Python compatible con JSON y asigna el Content-Type correspondiente.

## Ejemplo [1] · Enviar una lista de IDs

```python probar
with demo() as c:
    r = c.post("/echo", json={"ids": [1, 3]})
    print(json.loads(r.json()["body"]))
```

Usa `json=`, no `data=` para un objeto JSON.

### Resultado

`{'ids': [1, 3]}`.

## Para recordar

Usa `json=`, no `data=` para un objeto JSON.
