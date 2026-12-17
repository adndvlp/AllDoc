---
titulo: INCLUDE
orden: 30
busqueda:
  - include LOD
  - promedio de pedido
plantilla: curso
---

## Explicación

Añade dimensiones al nivel de detalle de la vista y permite reagregar el resultado.

## Ejemplo [1] · Ticket promedio por región

1. Crea { INCLUDE [Pedido] : SUM([Ventas]) }
2. Region en Rows y AVG del campo en Text.

### Resultado

Norte ≈233.33 (tres pedidos), Sur 262.50 (cuatro).

## Para recordar

Útil para calcular por entidad antes de promediar.
