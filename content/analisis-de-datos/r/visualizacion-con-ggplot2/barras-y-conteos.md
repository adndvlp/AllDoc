---
titulo: Barras y conteos
orden: 20
busqueda:
  - barplot
  - barras
  - geom_bar
  - geom_col
plantilla: curso
---

## Explicación

`geom_bar()` cuenta filas por categoría; `geom_col()` utiliza valores ya calculados.

## Ejemplo [1] · Graficar frecuencia de estados

```r probar
ggplot2::ggplot(pedidos, ggplot2::aes(estado)) + ggplot2::geom_bar()
```

La estadística por defecto es el conteo.

### Resultado

Barras cancelado=1 y completado=5.

## Para recordar

No vuelvas a contar una tabla ya agregada si quieres graficar sumas.
