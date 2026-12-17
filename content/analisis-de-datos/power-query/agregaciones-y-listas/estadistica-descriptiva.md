---
titulo: Estadística descriptiva
orden: 60
busqueda:
  - mediana
  - desviación estándar
  - percentil
plantilla: curso
---

## Explicación

`List.Median`, `List.StandardDeviation` y `List.Percentile` resumen distribución además de promedio.

## Ejemplo [1] · Calcular mediana de importes

```powerquery
List.Median(Pedidos[importe])
```

El cuarto valor de siete valores ordenados es la mediana.

### Resultado

150\.

## Para recordar

Median es el centro ordenado; StandardDeviation es muestral.
