---
titulo: Nulos al tabular
orden: 50
busqueda:
  - NaN
  - NA
  - missing
  - isna
plantilla: curso
---

## Explicación

Pandas puede representar campos nulos y ausentes como valores faltantes. Si debes distinguirlos, registra la presencia de la clave antes de convertir a tabla.

## Ejemplo [1] · Detectar faltantes de ciudad

```python probar
import pandas as pd
df = pd.json_normalize(pedidos)
print(df["cliente.ciudad"].isna().tolist())
```

Ana tiene ciudad y los otros dos registros carecen de valor útil.

### Resultado

`[False, True, True]`.

## Para recordar

No asumas que `None` y una clave ausente se conservan como categorías distintas.
