---
titulo: Mapas y uniones espaciales
orden: 30
busqueda:
  - geom_sf
  - st_join
  - mapa
plantilla: curso
---

## Explicación

`geom_sf()` dibuja geometrías; `st_join()` relaciona objetos según predicados espaciales.

## Ejemplo [1] · Dibujar ubicaciones ficticias

```r
g <- sf::st_as_sf(data.frame(lon = c(-99, -98), lat = c(19, 20)), coords = c("lon", "lat"), crs = 4326)
ggplot2::ggplot(g) + ggplot2::geom_sf()
```

geom_sf interpreta la columna de geometría. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Dos puntos en un plano de coordenadas geográficas.

## Para recordar

Verifica que ambos objetos tengan CRS compatibles antes de unir.
