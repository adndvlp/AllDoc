---
titulo: Cardinalidad y duplicación
orden: 80
busqueda:
  - 1 a muchos
  - many-to-many
  - duplicación
  - fan-out
plantilla: curso
---

## Explicación

La cardinalidad indica si una clave tiene una o varias coincidencias. Expandir una relación uno a varios repite valores del lado uno.

## Ejemplo [1] · Contar coincidencias por cliente

```powerquery
let J = Table.NestedJoin(Clientes,{"cliente"},Pedidos,{"cliente"},"p",JoinKind.LeftOuter) in Table.AddColumn(J,"coincidencias", each Table.RowCount([p]), Int64.Type)
```

El conteo se obtiene antes de expandir.

### Resultado

Clientes 1,2,3,4 tienen 3,2,2,0 coincidencias respectivamente.

## Para recordar

Valida claves de la dimensión antes de sumar una tabla expandida.
