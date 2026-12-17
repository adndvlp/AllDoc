---
titulo: Append Queries
orden: 10
busqueda:
  - Append
  - anexar
  - UNION ALL
plantilla: curso
---

## Explicación

Append combina filas de varias tablas alineando columnas por nombre. En M se usa `Table.Combine`.

## Ejemplo [1] · Anexar pedidos de dos periodos

```powerquery
let E = Table.SelectRows(Pedidos, each Date.Month([fecha]) = 1), F = Table.SelectRows(Pedidos, each Date.Month([fecha]) = 2) in Table.Combine({E,F})
```

Inicio > Anexar consultas.

### Resultado

7 filas con las 6 columnas originales.

## Para recordar

Append suma filas; Merge añade coincidencias entre tablas.
