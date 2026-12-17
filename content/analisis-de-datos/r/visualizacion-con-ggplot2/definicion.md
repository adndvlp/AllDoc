---
titulo: Visualización con ggplot2
orden: 10
busqueda:
  - ggplot
  - aes
  - geom
  - gráfico
plantilla: curso
---

## Explicación

ggplot2 construye gráficos por capas: datos, mapeos estéticos (`aes()`) y geometrías (`geom_*`).

## Ejemplo [1] · Graficar dos cantidades

```r probar
ggplot2::ggplot(productos, ggplot2::aes(producto, precio)) + ggplot2::geom_col()
```

geom_col usa alturas existentes.

### Resultado

Tres barras: Mouse 50, Teclado 100 y Monitor 300.

## Para recordar

Mapea variables dentro de aes; fija estilos constantes fuera.

## Nota

Requiere ggplot2; en scripts usa print() para mostrar objetos gráficos.
