---
titulo: record_path y meta
orden: 40
busqueda:
  - record_path
  - meta
  - expandir items
plantilla: curso
---

## Explicación

`record_path` indica qué lista anidada se convierte en filas; `meta` conserva campos del objeto padre.

## Ejemplo [1] · Crear una tabla de productos por pedido

```python probar
import pandas as pd
df = pd.json_normalize(pedidos, record_path="items", meta=["id"])
print(df[["id", "sku", "cantidad"]].to_dict(orient="records"))
```

Se conserva el id del pedido junto con cada producto.

### Resultado

Tres filas: `(101, A1, 2)`, `(101, B2, 1)`, `(102, A1, 1)`; columnas `id`, `sku`, `cantidad`.

## Para recordar

Cada item genera una fila; pedidos sin items no generan filas.
