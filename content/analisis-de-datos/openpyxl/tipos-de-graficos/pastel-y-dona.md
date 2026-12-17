---
titulo: PieChart() y DoughnutChart()
orden: 40
busqueda:
  - pie
  - dona
  - distribución porcentual
plantilla: curso
---

## Explicación

Muestran partes de un total, preferentemente con pocas categorías y datos positivos.

## Ejemplo [1] · Mostrar la participación de cada producto

```python probar
from openpyxl.chart import PieChart, DoughnutChart, Reference
resumen.append(['Laptop',3])
resumen.append(['Mouse',7])
resumen.append(['Teclado',3])
for clase,ancla in [(PieChart,'D2'),(DoughnutChart,'D18')]:
    graf = clase()
    graf.add_data(Reference(resumen,min_col=2,min_row=3,max_row=5))
    graf.set_categories(Reference(resumen,min_col=1,min_row=3,max_row=5))
    resumen.add_chart(graf,ancla)
```

### Resultado

Dos gráficos de la distribución 3, 7 y 3 unidades por producto.

## Para recordar

Agrega categorías repetidas antes de graficar.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
