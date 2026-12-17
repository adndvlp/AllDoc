---
titulo: Media, mediana y moda
orden: 20
busqueda:
  - promedio
  - mediana
  - moda
plantilla: curso
---

## Explicación

`mean()` y `median()` calculan media y mediana; la moda estadística es el valor más frecuente.

## Ejemplo [1] · Encontrar el importe más frecuente

```r probar
names(which.max(table(pedidos$monto)))
```

table cuenta frecuencias y which.max localiza la mayor.

### Resultado

`"100"`.

## Para recordar

`mode()` en R no calcula moda estadística.

## Nota

Con varios modos esta expresión devuelve solo el primero.
