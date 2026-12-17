---
titulo: BubbleChart()
orden: 60
busqueda:
  - bubble
  - tamaño de burbuja
plantilla: curso
---

## Explicación

Agrega una tercera magnitud que determina el tamaño de cada punto.

## Ejemplo [1] · Dimensionar puntos por importe

```python probar
from openpyxl.chart import BubbleChart, Reference, Series
for r in range(2,7):
    ws.cell(r,8,ws.cell(r,4).value*ws.cell(r,5).value)
graf = BubbleChart()
x = Reference(ws,min_col=4,min_row=2,max_row=6)
y = Reference(ws,min_col=5,min_row=2,max_row=6)
z = Reference(ws,min_col=8,min_row=2,max_row=6)
graf.series.append(Series(values=y,xvalues=x,zvalues=z,title='Importe'))
ws.add_chart(graf,'J2')
```

### Resultado

Cinco burbujas con tamaño proporcional al importe de cada venta.

## Para recordar

Cada serie requiere X, Y y tamaño con igual número de observaciones.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
