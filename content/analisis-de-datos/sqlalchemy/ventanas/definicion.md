---
titulo: Funciones de ventana
orden: 10
busqueda:
  - Definición
  - Mostrar total general junto a cada pedido
plantilla: curso
---

## Explicación

over() calcula sobre filas relacionadas sin reducirlas a una fila por grupo. partition_by separa grupos y order_by define su orden de cálculo.

## Ejemplo [1] · Mostrar total general junto a cada pedido

```python probar
ver(select(pedidos.c.id,pedidos.c.monto,func.sum(pedidos.c.monto).over().label("total")).order_by(pedidos.c.id))
```

El ORDER BY de la ventana no garantiza el orden final del resultado.

### Resultado · Ver resultado

```text
('id', 'monto', 'total')
[(101, 100, 1030), (102, 200, 1030), (103, 200, 1030), (104, 50, 1030), (105, 300, 1030), (106, 100, 1030), (107, 80, 1030)]
```

## Para recordar

El ORDER BY de la ventana no garantiza el orden final del resultado.
