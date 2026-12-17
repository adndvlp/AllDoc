---
titulo: Ticket promedio y compradores
orden: 30
busqueda:
  - AOV
  - average order value
  - clientes únicos
plantilla: curso
---

## Explicación

Ticket promedio divide ventas por pedidos distintos; compradores se cuentan por identificador único.

## Ejemplo [1] · Calcular ticket completado

1. Filtra Estado Completado
2. crea SUM([Ventas])/COUNTD([Pedido]) y COUNTD([ClienteID]).

### Resultado

Ticket 283.33; cuatro compradores.

## Para recordar

No uses AVG(Ventas) si la tabla tiene líneas de pedido.
