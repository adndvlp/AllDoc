---
titulo: DataFrame a hoja
orden: 40
busqueda:
  - pandas
  - dataframe_to_rows
  - DataFrame
plantilla: curso
---

## Explicación

dataframe_to_rows transforma un DataFrame en filas utilizables por append().

## Ejemplo [1] · Escribir un DataFrame en una hoja

```python probar
import pandas as pd
from openpyxl.utils.dataframe import dataframe_to_rows
df = pd.DataFrame({'Producto':['Laptop','Mouse'],'Total':[2400,140]})
h = wb.create_sheet('Pandas')
for fila in dataframe_to_rows(df,index=False,header=True):
    h.append(fila)
print(list(h.values))
```

### Resultado

[('Producto', 'Total'), ('Laptop', 2400), ('Mouse', 140)].

## Para recordar

Requiere pandas; index=False evita agregar el índice como columna.

## Nota

Requiere instalar la biblioteca externa que se importa en el ejemplo.
