---
titulo: Limpieza y valores ausentes
orden: 70
busqueda:
  - missing
  - NaN
  - drop_duplicates
plantilla: curso
---

## Explicación

La limpieza convierte tipos, trata ausencias y elimina duplicados conforme a reglas de negocio.

## Ejemplo [1] · Completar el país desconocido

```python probar
import pandas as pd
r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
r.raise_for_status()
df = pd.json_normalize(r.json()["data"])
df["customer.country"] = df["customer.country"].fillna("Unknown")
print(df.loc[df["id"] == 104, "customer.country"].iloc[0])
```

No conviertas automáticamente un valor ausente a cero sin justificarlo.

### Resultado

Unknown.

## Para recordar

No conviertas automáticamente un valor ausente a cero sin justificarlo.
