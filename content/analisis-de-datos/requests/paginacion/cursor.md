---
titulo: Cursor
orden: 40
busqueda:
  - cursor-based
  - next_cursor
plantilla: curso
---

## Explicación

Un cursor identifica la posición siguiente según el servidor. Puede ser un token opaco, no un número que deba incrementarse.

## Ejemplo [1] · Avanzar mediante cursor

```python probar
cursor = None
rows = []
for _ in range(10):
    r = requests.get(BASE + "/orders", params={"limit": 2, "cursor": cursor}, timeout=5)
    r.raise_for_status()
    payload = r.json()
    rows.extend(payload["data"])
    cursor = payload["next_cursor"]
    if cursor is None:
        break
else:
    raise RuntimeError("Límite de páginas")
print(len(rows))
```

Reenvía el cursor recibido sin modificarlo.

### Resultado

4\.

## Para recordar

Reenvía el cursor recibido sin modificarlo.
