---
titulo: Histogramas y boxplots
orden: 40
busqueda:
  - histograma
  - distribución
  - boxplot
plantilla: curso
---

## Explicación

`geom_histogram()` divide valores numéricos en intervalos; `geom_boxplot()` muestra mediana, cuartiles y valores extremos.

## Ejemplo [1] · Visualizar dispersión por estado

```r probar
ggplot2::ggplot(pedidos, ggplot2::aes(estado, monto)) + ggplot2::geom_boxplot()
```

El boxplot resume cada grupo.

### Resultado

Dos cajas; cancelado tiene una observación en 150 y completado cinco observaciones.

## Para recordar

El ancho de intervalo modifica la lectura del histograma.

## Nota

Con pocos datos conviene mostrar también los puntos.
