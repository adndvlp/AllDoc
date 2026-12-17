---
titulo: Visualización interactiva y espacial
orden: 10
busqueda:
  - plotly
  - sf
  - mapas
  - animación
plantilla: curso
---

## Explicación

Los gráficos interactivos permiten explorar marcas y escalas; los datos espaciales añaden geometrías y sistemas de coordenadas.

## Ejemplo [1] · Crear un gráfico interactivo

```r
plotly::plot_ly(productos, x = ~producto, y = ~precio, type = "bar")
```

plot_ly usa las columnas para las marcas. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Tres barras interactivas con precios 50, 100 y 300.

## Para recordar

Distingue interactividad, animación y análisis espacial.

## Nota

Requiere plotly y un visor HTML.
