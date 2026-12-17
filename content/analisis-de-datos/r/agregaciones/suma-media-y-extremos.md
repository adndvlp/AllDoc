---
titulo: Suma, media y extremos
orden: 30
busqueda:
  - SUM
  - AVG
  - MIN
  - MAX
plantilla: curso
---

## Explicación

`sum()`, `mean()`, `min()`, `max()` calculan distintos resúmenes de un vector.

## Ejemplo [1] · Resumir importes

```r probar
c(total = sum(pedidos$monto), media = mean(pedidos$monto),
  minimo = min(pedidos$monto), maximo = max(pedidos$monto))
```

Se calcula cada estadístico sobre los seis importes.

### Resultado

total 900, media 150, mínimo 50, máximo 300.

## Para recordar

Usa na.rm si la regla de negocio permite excluir faltantes.
