---
titulo: Transformar columnas
orden: 10
busqueda:
  - transform columns
  - add column
plantilla: curso
---

## Explicación

Power Query puede derivar columnas o cambiar las existentes antes de construir el modelo.

## Ejemplo [1] · Crear importe de línea

1. En referencia de Pedidos agrega columna personalizada ` [Cantidad] * [Precio] ` con nombre ImporteLinea y tipo decimal fijo.

### Resultado

Pedido 3: 120; pedido 6: 300.

## Para recordar

Transformar modifica una columna; agregar conserva la original.
