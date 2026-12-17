---
titulo: MEDIAN, desviación y percentiles
orden: 70
busqueda:
  - median
  - stdev
  - percentile
  - estadística
plantilla: curso
---

## Explicación

MEDIAN devuelve el valor central; STDEV.P mide dispersión poblacional; PERCENTILE.INC calcula un percentil interpolado inclusivo.

## Ejemplo [1] · Medir distribución de precios

```dax
Precio mediano = MEDIAN(Pedidos[Precio])
Percentil 75 precio = PERCENTILE.INC(Pedidos[Precio], 0.75)
```

### Resultado

Mediana 100; percentil 75 = 112.5.

## Para recordar

La media puede cambiar mucho por valores extremos.

## Nota

Crea cada medida por separado. STDEV.P mide dispersión si las ocho filas son toda la población; STDEV.S si son una muestra.
