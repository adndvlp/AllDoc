---
titulo: pd.DataFrame y json_normalize
orden: 30
busqueda:
  - pandas
  - flatten
  - normalizar JSON
plantilla: curso
---

## Explicación

DataFrame convierte registros en filas; json_normalize expande diccionarios anidados en columnas separadas.

## Ejemplo [1] · Aplanar el cliente anidado

```python probar
import pandas as pd
r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
r.raise_for_status()
df = pd.json_normalize(r.json()["data"])
print(df.loc[0, ["id", "customer.country"]].tolist())
```

El nombre de las columnas depende de las claves y del separador.

### Resultado

[101, 'MX'].

## Para recordar

El nombre de las columnas depende de las claves y del separador.
