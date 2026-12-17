---
titulo: Exportación Excel
orden: 70
busqueda:
  - to_excel
  - openpyxl
  - xlsx
plantilla: curso
---

## Explicación

Utiliza pandas con un motor Excel para guardar un DataFrame como hoja de cálculo.

## Ejemplo [1] · Crear una hoja de pedidos

```python probar
import pandas as pd
with TemporaryDirectory() as tmp:
    p = Path(tmp) / "pedidos.xlsx"
    pd.DataFrame(PEDIDOS).to_excel(p, index=False, engine="openpyxl")
    print(pd.read_excel(p).shape)
```

Requiere pandas y openpyxl.

### Resultado

`(4, 5)`.

## Para recordar

Requiere pandas y openpyxl.
