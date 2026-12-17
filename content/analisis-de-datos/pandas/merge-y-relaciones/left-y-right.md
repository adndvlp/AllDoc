---
titulo: left y right
orden: 30
busqueda:
  - left y right
  - mostrar clientes con o sin pedido
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

left conserva filas de la izquierda; right las de la derecha, incluso sin pareja.

## Ejemplo [1] · Mostrar clientes con o sin pedido

```python probar
clientes[['cliente_id','nombre']].merge(pedidos[['cliente_id','pedido_id']],on='cliente_id',how='left',sort=False)
```

Los campos del lado sin coincidencia quedan nulos.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id nombre  pedido_id
0           1    Ana      101.0
1           1    Ana      103.0
2           1    Ana      107.0
3           2   Luis      102.0
4           2   Luis      105.0
5           3  Marta      104.0
6           3  Marta      106.0
7           4  Pedro        NaN
8           5    Eva        NaN
```

## Para recordar

Los campos del lado sin coincidencia quedan nulos.
