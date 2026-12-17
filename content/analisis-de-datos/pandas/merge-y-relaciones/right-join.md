---
titulo: RIGHT JOIN
orden: 100
busqueda:
  - right join
  - conservar todos los clientes del lado derecho
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

how='right' conserva las filas del DataFrame derecho, tengan pareja o no.

## Ejemplo [1] · Conservar todos los clientes del lado derecho

```python probar
pedidos[['cliente_id','pedido_id']].merge(clientes[['cliente_id','nombre']],on='cliente_id',how='right')
```

Equivale a invertir los objetos de un left merge.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id nombre
0           1      101.0    Ana
1           1      103.0    Ana
2           1      107.0    Ana
3           2      102.0   Luis
4           2      105.0   Luis
5           3      104.0  Marta
6           3      106.0  Marta
7           4        NaN  Pedro
8           5        NaN    Eva
```

## Para recordar

Equivale a invertir los objetos de un left merge.
