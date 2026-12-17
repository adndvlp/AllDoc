---
titulo: SORT y SORTBY
orden: 60
busqueda:
  - ORDENAR
  - ORDENARPOR
plantilla: curso
---

## Explicación

SORT ordena una matriz por índice de columna; SORTBY usa una matriz de claves de orden separada.

## Ejemplo [1] · Ordenar pedidos por importe e id

```excel probar
=SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1)
```

1 es ascendente; -1 descendente.

### Resultado

103, 102, 104, 107, 101, 106, 105, 108.

## Para recordar

1 es ascendente; -1 descendente.
