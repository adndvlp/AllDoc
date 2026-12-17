---
titulo: Conteo de filas y no nulos
orden: 20
busqueda:
  - COUNT
  - contar null
  - contar filas
plantilla: curso
---

## Explicación

`Table.RowCount` cuenta filas; `List.Count` cuenta elementos, incluidos null, y `List.NonNullCount` cuenta los no nulos.

## Ejemplo [1] · Comparar conteos de canal

```powerquery
[filas=Table.RowCount(Pedidos), valores=List.Count(Pedidos[canal]), no_nulos=List.NonNullCount(Pedidos[canal])]
```

Las dos primeras cuentas incluyen el pedido sin canal.

### Resultado

[filas=7, valores=7, no_nulos=6].

## Para recordar

No confundas cantidad de registros con cantidad de valores presentes.
