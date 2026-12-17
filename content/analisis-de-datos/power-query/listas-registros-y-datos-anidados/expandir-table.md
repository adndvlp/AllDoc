---
titulo: Expandir Table
orden: 40
busqueda:
  - expandir tabla
  - expandir detalles
  - expand
plantilla: curso
---

## Explicación

`Table.ExpandTableColumn` añade campos de cada tabla anidada a la salida.

## Ejemplo [1] · Recuperar pedidos agrupados

```powerquery
let G = Table.Group(Pedidos,{"cliente"},{{"detalle",each _,type table}}) in Table.ExpandTableColumn(G,"detalle",{"id","importe"})
```

Se recuperan las filas de cada grupo sin duplicar la clave cliente.

### Resultado

7 filas con cliente,id,importe; cliente 1 tiene ids 101,102,107.

## Para recordar

Selecciona solo las columnas necesarias y comprueba el número de filas.
