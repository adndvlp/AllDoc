---
titulo: Series temporales y pronósticos
orden: 10
busqueda:
  - time series
  - ts
  - forecasting
plantilla: curso
---

## Explicación

Una serie temporal ordena observaciones en el tiempo; `ts()` representa series regulares con frecuencia conocida.

## Ejemplo [1] · Representar ventas mensuales

```r probar
x <- ts(c(100, 120, 140), start = c(2026, 1), frequency = 12)
frequency(x)
```

La serie representa doce periodos por año.

### Resultado

`12`.

## Para recordar

Comprueba frecuencia y huecos antes de ajustar un pronóstico.
