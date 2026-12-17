---
titulo: ExcelWriter y pandas
orden: 50
busqueda:
  - ExcelWriter
  - to_excel
  - engine openpyxl
plantilla: curso
---

## Explicación

pandas puede escribir DataFrames con motor openpyxl y luego personalizar la hoja mediante el objeto Workbook.

## Ejemplo [1] · Exportar con ExcelWriter y congelar cabecera

```python probar
import pandas as pd
df = pd.DataFrame({'Producto':['Laptop','Mouse'],'Total':[2400,140]})
with pd.ExcelWriter('pandas.xlsx',engine='openpyxl') as writer:
    df.to_excel(writer,sheet_name='Reporte',index=False)
    writer.sheets['Reporte'].freeze_panes = 'A2'
print(load_workbook('pandas.xlsx')['Reporte']['B2'].value)
```

### Resultado

2400; la cabecera queda inmovilizada.

## Para recordar

Requiere pandas; usa un context manager para cerrar y guardar.

## Nota

Requiere instalar la biblioteca externa que se importa en el ejemplo.
