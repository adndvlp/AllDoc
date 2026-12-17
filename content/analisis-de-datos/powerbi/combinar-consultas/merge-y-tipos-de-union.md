---
titulo: Merge y tipos de unión
orden: 20
busqueda:
  - left outer
  - inner
  - right
  - full
  - anti join
plantilla: curso
---

## Explicación

Left outer conserva izquierda; inner solo coincidencias; right/full outer y anti-joins cubren otros casos.

## Ejemplo [1] · Encontrar clientes sin pedido

1. Combinar Clientes con Pedidos por ClienteID, Left anti.

### Resultado

Una fila: Diego, ClienteID 4.

## Para recordar

El tipo de unión determina qué filas sobreviven.
