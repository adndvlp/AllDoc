---
titulo: TOPN
orden: 40
busqueda:
  - topn
  - top N
  - ranking
plantilla: curso
---

## Explicación

Devuelve las primeras N filas por criterios de orden; puede incluir más de N si hay empate en el límite.

## Ejemplo [1] · Seleccionar dos pedidos más caros

```dax
EVALUATE
TOPN(2, ADDCOLUMNS(Pedidos, "ImportePedido", Pedidos[Cantidad]*Pedidos[Precio]), [ImportePedido], DESC, Pedidos[PedidoID], ASC)
ORDER BY [ImportePedido] DESC
```

### Resultado

Pedido 6 con 300 y pedido 2 con 200, junto a las demás columnas.

## Para recordar

TOPN no garantiza orden final de salida.
