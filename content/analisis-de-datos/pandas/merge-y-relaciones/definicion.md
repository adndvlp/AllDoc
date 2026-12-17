---
titulo: merge y relaciones
orden: 10
busqueda:
  - merge y relaciones
  - qué es merge y relaciones
  - cómo usar merge y relaciones en pandas
plantilla: curso
---

## Explicación

merge combina tablas mediante claves compartidas, como un JOIN de SQL.

## Ejemplo [1] · Traer nombres a pedidos

```python probar
pedidos.merge(clientes[['cliente_id','nombre']],on='cliente_id',how='inner')[['pedido_id','nombre']]
```

Una fila puede coincidir con varias del otro lado.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id nombre
0        101    Ana
1        102   Luis
2        103    Ana
3        104  Marta
4        105   Luis
5        106  Marta
6        107    Ana
```

## Para recordar

La cardinalidad de las claves determina cuántas filas resultan.
