---
titulo: Expandir tablas y registros
orden: 30
busqueda:
  - expand table
  - record
  - nested table
plantilla: curso
---

## Explicación

Merge produce una columna de tablas anidadas que se expande para incorporar campos.

## Ejemplo [1] · Expandir pedidos de clientes

1. Merge Clientes con Pedidos mediante Left outer.
2. Expande PedidoID, sin prefijo si quieres.

### Resultado

Nueve filas: ocho pedidos y Diego con PedidoID null.

## Para recordar

Una coincidencia múltiple puede aumentar las filas.
