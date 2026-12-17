---
titulo: AVERAGEX
orden: 30
busqueda:
  - averagex
  - promedio de expresión
plantilla: curso
---

## Explicación

Promedia los valores de una expresión evaluada por fila.

## Ejemplo [1] · Promedio por pedido incluyendo cancelados

```dax
Importe medio = AVERAGEX(Pedidos, Pedidos[Cantidad]*Pedidos[Precio])
```

### Resultado

143.75.

## Para recordar

Define la tabla que representa las unidades del promedio.
