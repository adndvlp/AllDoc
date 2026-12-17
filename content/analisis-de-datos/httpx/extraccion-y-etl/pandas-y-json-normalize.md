---
titulo: Pandas y json_normalize
orden: 50
busqueda:
  - pandas
  - DataFrame
  - json_normalize
plantilla: curso
---

## Explicación

Convierte registros JSON en un DataFrame para limpiar, agregar y analizar datos tabulares.

## Ejemplo [1] · Crear una tabla de pedidos

```python probar
import pandas as pd
with demo() as c:
    d = c.get("/pedidos", params={"limit": 10}).json()
df = pd.json_normalize(d["items"])
print(df.shape, df["importe"].sum())
```

Requiere `python -m pip install pandas`.

### Resultado

`(4, 5) 2500`.

## Para recordar

Requiere `python -m pip install pandas`.
