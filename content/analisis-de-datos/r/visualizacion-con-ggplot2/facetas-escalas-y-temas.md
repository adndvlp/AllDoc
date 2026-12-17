---
titulo: Facetas, escalas y temas
orden: 60
busqueda:
  - facet
  - theme
  - labels
  - scales
plantilla: curso
---

## Explicación

`facet_wrap()` divide en paneles; `scale_*()`, `labs()` y `theme_*()` ajustan ejes, etiquetas y apariencia.

## Ejemplo [1] · Separar productos por categoría

```r probar
ggplot2::ggplot(productos, ggplot2::aes(producto, precio)) + ggplot2::geom_col() + ggplot2::facet_wrap(~categoria) + ggplot2::labs(x = "Producto", y = "Precio") + ggplot2::theme_minimal()
```

La fórmula de facet define la categoría de panel.

### Resultado

Dos paneles: Accesorios y Pantallas, con sus barras.

## Para recordar

Usa escalas comparables al contrastar paneles.
