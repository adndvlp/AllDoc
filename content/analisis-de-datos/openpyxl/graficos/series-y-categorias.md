---
titulo: Series y categorías
orden: 30
busqueda:
  - add_data
  - set_categories
  - Series
plantilla: curso
---

## Explicación

add_data incorpora series y set_categories asigna etiquetas a los puntos.

## Ejemplo [1] · Crear una serie y sus categorías

```python probar
from openpyxl.chart import BarChart, Reference
graf = BarChart()
graf.add_data(Reference(ws,min_col=4,min_row=1,max_row=6),titles_from_data=True)
graf.set_categories(Reference(ws,min_col=1,min_row=2,max_row=6))
ws.add_chart(graf,'I2')
print(len(graf.series))
```

### Resultado

1; las categorías son los IDs 101 a 105.

## Para recordar

Las categorías deben corresponder con las observaciones de cada serie.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
