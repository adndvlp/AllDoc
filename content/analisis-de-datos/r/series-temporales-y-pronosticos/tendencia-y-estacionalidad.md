---
titulo: Tendencia y estacionalidad
orden: 20
busqueda:
  - decompose
  - STL
  - estacionalidad
plantilla: curso
---

## Explicación

La tendencia describe cambio persistente; la estacionalidad describe patrones que se repiten con una frecuencia.

## Ejemplo [1] · Descomponer una serie trimestral simulada

```r probar
x <- ts(rep(c(10, 20, 30, 40), 3) + 1:12, frequency = 4)
d <- decompose(x)
round(d$figure, 1)
```

El modelo aditivo separa tendencia y efecto estacional.

### Resultado

Patrón estacional trimestral -15, -5, 5, 15.

## Para recordar

Necesitas suficientes ciclos observados para separar componentes.
