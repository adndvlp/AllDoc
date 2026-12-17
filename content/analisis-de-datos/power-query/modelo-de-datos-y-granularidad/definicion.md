---
titulo: Modelo de datos y granularidad
orden: 10
busqueda:
  - hechos
  - dimensiones
  - star schema
  - granularidad
plantilla: curso
---

## Explicación

La granularidad describe qué representa una fila. En un modelo analítico, una tabla de hechos registra eventos y una dimensión describe entidades.

## Ejemplo [1] · Identificar las entidades del dataset

```powerquery
[pedidos=Table.RowCount(Pedidos), clientes=Table.RowCount(Clientes)]
```

Pedidos contiene eventos de compra; Clientes contiene entidades descriptivas.

### Resultado

7 pedidos y 4 clientes, con distinta granularidad.

## Para recordar

Define qué representa una fila antes de unir o agregar.
