---
titulo: Validación de estructura
orden: 30
busqueda:
  - schema
  - validación
  - missing fields
  - Pydantic
plantilla: curso
---

## Explicación

Comprueba que el resultado tenga los campos y tipos requeridos antes de usarlo.

## Ejemplo [1] · Validar una página de pedidos

```python probar
with demo() as c:
    d = c.get("/pedidos").raise_for_status().json()
    if not isinstance(d, dict) or not isinstance(d.get("items"), list):
        raise ValueError("esquema inesperado")
    for fila in d["items"]:
        if not isinstance(fila, dict) or not isinstance(fila.get("id"), int):
            raise ValueError("id inválido")
    print("válido")
```

Un 200 no garantiza que existan los campos esperados.

### Resultado

`válido`.

## Para recordar

Un 200 no garantiza que existan los campos esperados.
