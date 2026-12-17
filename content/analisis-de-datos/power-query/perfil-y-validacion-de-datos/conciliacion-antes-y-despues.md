---
titulo: Conciliación antes y después
orden: 60
busqueda:
  - reconciliación
  - control de totales
  - fan-out
plantilla: curso
---

## Explicación

Compara conteos y totales antes y después de una transformación para detectar pérdida o multiplicación accidental.

## Ejemplo [1] · Validar que Merge no duplica pedidos

```powerquery
let J = Table.NestedJoin(Pedidos,{"cliente"},Clientes,{"cliente"},"c",JoinKind.LeftOuter), E = Table.ExpandTableColumn(J,"c",{"nombre"}) in [antes=List.Sum(Pedidos[importe]), despues=List.Sum(E[importe]), filas=Table.RowCount(E)]
```

Una clave de cliente única conserva el importe total.

### Resultado

[antes=1030, despues=1030, filas=7].

## Para recordar

El total puede cambiar si la transformación pretende cambiarlo; documenta la razón.
