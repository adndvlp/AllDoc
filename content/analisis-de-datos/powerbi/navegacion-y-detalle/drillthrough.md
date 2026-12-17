---
titulo: Drillthrough
orden: 30
busqueda:
  - drillthrough
  - detalle
  - back button
plantilla: curso
---

## Explicación

Una página de detalle recibe un filtro desde un punto de otro visual.

## Ejemplo [1] · Abrir detalle de cliente

1. Crea página Detalle con Clientes[ClienteID] en filtros Drillthrough y tabla PedidoID, Fecha, Estado.
2. En origen usa tabla de clientes con ClienteID y Ventas; clic derecho en cliente 1 > Drillthrough.

### Resultado

Detalle con pedidos 1, 3 y 6 de Ana; botón Atrás permite regresar.

## Para recordar

El campo de origen debe corresponder al filtro de drillthrough.
