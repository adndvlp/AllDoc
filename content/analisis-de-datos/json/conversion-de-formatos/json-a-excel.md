---
titulo: JSON a Excel
orden: 40
busqueda:
  - Excel
  - xlsx
  - to_excel
  - openpyxl
plantilla: curso
---

## Explicación

Un DataFrame plano se puede guardar en una hoja Excel mediante `to_excel`. Las entidades anidadas pueden ir en hojas separadas.

## Ejemplo [1] · Exportar resumen a Excel

```python
import pandas as pd
p = carpeta / "resumen.xlsx"
pd.DataFrame(resumen).to_excel(p, index=False, engine="openpyxl")
print(pd.read_excel(p, engine="openpyxl").shape)
```

Se escribe una hoja con dos columnas y tres filas de datos. Ejecuta este ejemplo en un entorno con pandas y openpyxl.

### Resultado

`(3, 2)`.

## Para recordar

Usa `index=False` si el índice no forma parte de tus datos.

## Nota

Requiere `pip install pandas openpyxl`.
