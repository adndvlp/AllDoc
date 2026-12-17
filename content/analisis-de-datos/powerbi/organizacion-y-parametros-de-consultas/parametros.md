---
titulo: Parámetros
orden: 30
busqueda:
  - manage parameters
  - parámetro M
plantilla: curso
---

## Explicación

Un parámetro es un valor configurable que una consulta puede consumir.

## Ejemplo [1] · Filtrar por importe

1. Crea parámetro decimal MinPrecio=100.
2. En referencia de Pedidos crea una consulta en blanco y usa `Table.SelectRows(Pedidos, each [Precio] >= MinPrecio)` en Editor avanzado.

### Resultado

Cinco pedidos: 1, 2, 6, 7, 8.

## Para recordar

Centraliza rutas, fechas o límites reutilizados.
