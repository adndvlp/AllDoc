---
titulo: Geometrías y CRS
orden: 20
busqueda:
  - sf
  - CRS
  - st_as_sf
  - coordenadas
plantilla: curso
---

## Explicación

sf combina atributos con geometrías; el CRS define el sistema de referencia de coordenadas.

## Ejemplo [1] · Crear dos puntos de ejemplo

```r
x <- data.frame(lon = c(-99, -98), lat = c(19, 20))
g <- sf::st_as_sf(x, coords = c("lon", "lat"), crs = 4326)
sf::st_geometry_type(g)
```

Las coordenadas están en longitud y latitud WGS84. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Dos geometrías POINT.

## Para recordar

Declara el CRS de origen y transforma antes de medir distancias si corresponde.

## Nota

Requiere sf.
