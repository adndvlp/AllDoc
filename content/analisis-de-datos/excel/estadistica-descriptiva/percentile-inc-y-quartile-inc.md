---
titulo: PERCENTILE.INC y QUARTILE.INC
orden: 50
busqueda:
  - percentiles
  - quartiles
  - p90
  - p25
plantilla: curso
---

## Explicación

Estiman posiciones de distribución usando extremos inclusivos.

## Ejemplo [1] · Obtener tercer cuartil

```excel probar
=QUARTILE.INC(tSales[amount],3)
=PERCENTILE.INC(tSales[amount],0.75)
```

Un percentil puede interpolar valores no observados.

### Resultado

300 y 300.

## Para recordar

Un percentil puede interpolar valores no observados.
