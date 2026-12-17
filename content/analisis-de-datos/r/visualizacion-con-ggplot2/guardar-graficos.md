---
titulo: Guardar gráficos
orden: 70
busqueda:
  - exportar gráfica
  - PNG
  - PDF
  - ggsave
plantilla: curso
---

## Explicación

`ggsave()` escribe un gráfico a un archivo con tamaño y resolución especificados.

## Ejemplo [1] · Exportar un PNG temporal

```r probar
g <- ggplot2::ggplot(productos, ggplot2::aes(producto, precio)) + ggplot2::geom_col()
ruta <- tempfile(fileext = ".png")
ggplot2::ggsave(ruta, plot = g, width = 6, height = 4, dpi = 150)
file.exists(ruta)
```

El tamaño en pulgadas se multiplica por dpi.

### Resultado

`TRUE`; PNG de 900×600 píxeles.

## Para recordar

Pasa explícitamente el objeto gráfico.
