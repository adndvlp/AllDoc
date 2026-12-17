---
titulo: Bootstrap
orden: 40
busqueda:
  - bootstrap
  - remuestreo
  - intervalo
plantilla: curso
---

## Explicación

El bootstrap estima variabilidad remuestreando con reemplazo las observaciones disponibles.

## Ejemplo [1] · Estimar variabilidad de una media

```r probar
set.seed(42)
x <- c(10, 20, 30, 40)
medias <- replicate(1000, mean(sample(x, replace = TRUE)))
quantile(medias, c(.025, .975))
```

Cada réplica tiene cuatro observaciones con reemplazo.

### Resultado

Dos límites de un intervalo percentil empírico de las medias; dependen del remuestreo.

## Para recordar

El esquema de remuestreo debe respetar la dependencia de los datos.
