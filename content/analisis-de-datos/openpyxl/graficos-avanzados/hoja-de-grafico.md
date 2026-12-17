---
titulo: Chartsheet
orden: 50
busqueda:
  - chartsheet
  - hoja de gráfico
plantilla: curso
---

## Explicación

create_chartsheet() crea una hoja dedicada a un gráfico.

## Ejemplo [1] · Crear una pestaña dedicada a un gráfico

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
hoja = wb.create_chartsheet('GraficoVentas')
hoja.add_chart(graf)
print(wb.sheetnames)
```

### Resultado

['Ventas', 'Resumen', 'GraficoVentas'].

## Para recordar

No es una Worksheet con celdas; usa referencias a otra hoja.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
