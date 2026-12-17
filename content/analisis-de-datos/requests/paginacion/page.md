---
titulo: Page y per_page
orden: 20
busqueda:
  - page
  - per_page
  - páginas
plantilla: curso
---

## Explicación

La paginación por página incrementa un número y usa un tamaño de página definido por la API.

## Ejemplo [1] · Recorrer todas las páginas

```python probar
rows = []
for page in range(1, 10):
    r = requests.get(BASE + "/orders", params={"page": page, "per_page": 2}, timeout=5)
    r.raise_for_status()
    payload = r.json()
    rows.extend(payload["data"])
    if not payload["next"]:
        break
else:
    raise RuntimeError("Límite de páginas")
print([x["id"] for x in rows])
```

Empieza en 0 o 1 según el contrato.

### Resultado

[101, 102, 103, 104].

## Para recordar

Empieza en 0 o 1 según el contrato.
