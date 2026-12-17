---
titulo: JSON anidado y módulo json
orden: 20
busqueda:
  - listas
  - diccionarios
  - dumps
  - loads
plantilla: curso
---

## Explicación

`.json()` interpreta el cuerpo HTTP; `json.dumps` y `json.loads` serializan e interpretan texto JSON fuera de la petición.

## Ejemplo [1] · Serializar una respuesta para guardarla

```python probar
with demo() as c:
    d = c.get("/pedidos/1").json()
    texto = json.dumps(d, ensure_ascii=False)
    print(json.loads(texto)["id"])
```

No confundas un diccionario Python con texto JSON.

### Resultado

`1`.

## Para recordar

No confundas un diccionario Python con texto JSON.
