---
titulo: Gráfico combinado y eje secundario
orden: 30
busqueda:
  - combinar barras y línea
  - eje secundario
  - axId
plantilla: curso
---

## Explicación

Se pueden combinar gráficos y asignar un eje Y secundario mediante un identificador distinto.

## Ejemplo [1] · Combinar unidades y precio

```python probar
from openpyxl.chart import BarChart, LineChart, Reference
barras = BarChart()
barras.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
linea = LineChart()
linea.add_data(Reference(ws,min_col=5,min_row=1,max_row=6),titles_from_data=True)
barras.y_axis.title = 'Unidades'
linea.y_axis.title = 'Precio'
linea.y_axis.axId = 200
barras.y_axis.crosses = 'max'
barras += linea
ws.add_chart(barras,'I2')
```

### Resultado

Gráfico combinado con barras de unidades y línea de precio en ejes distintos.

## Para recordar

Etiqueta ambas unidades para no confundir escalas.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
