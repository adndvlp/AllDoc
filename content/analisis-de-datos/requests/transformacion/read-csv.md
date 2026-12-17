---
titulo: BytesIO y read_csv
orden: 40
busqueda:
  - BytesIO
  - read_csv
  - CSV
plantilla: curso
---

## Explicación

BytesIO convierte bytes en un objeto de archivo en memoria que pandas puede leer.

## Ejemplo [1] · Leer un CSV descargado

```python probar
from io import BytesIO
import pandas as pd
r = requests.get(BASE + "/csv", timeout=5)
r.raise_for_status()
df = pd.read_csv(BytesIO(r.content))
print(df["amount"].sum())
```

No necesitas guardar el CSV si es pequeño y solo vas a analizarlo.

### Resultado

1100\.

## Para recordar

No necesitas guardar el CSV si es pequeño y solo vas a analizarlo.
