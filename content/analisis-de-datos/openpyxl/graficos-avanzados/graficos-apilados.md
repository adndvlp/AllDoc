---
titulo: Gráficos apilados
orden: 20
busqueda:
  - stacked
  - percentStacked
  - overlap
plantilla: curso
---

## Explicación

grouping='stacked' apila series por categoría; percentStacked muestra proporciones.

## Ejemplo [1] · Apilar canales por mes

```python probar
from openpyxl.chart import BarChart, Reference
h = wb.create_sheet('Canales')
for r in [('Mes','Tienda','Web'),('Agosto',10,20),('Septiembre',15,25)]:
    h.append(r)
graf = BarChart(grouping='stacked',overlap=100)
graf.add_data(Reference(h,min_col=2,max_col=3,min_row=1,max_row=3),titles_from_data=True)
graf.set_categories(Reference(h,min_col=1,min_row=2,max_row=3))
h.add_chart(graf,'E2')
```

### Resultado

Columnas apiladas con totales 30 y 40.

## Para recordar

Usa magnitudes aditivas con la misma unidad.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
