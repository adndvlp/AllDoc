---
titulo: Rank por grupo
orden: 40
busqueda:
  - rank por grupo
  - rankear monto por cliente
  - pandas rankings
plantilla: curso
---

## Explicación

groupby().rank() asigna posiciones independientes dentro de cada grupo.

## Ejemplo [1] · Rankear monto por cliente

```python probar
pedidos.assign(rango=pedidos.groupby('cliente_id')['monto'].rank(method='min',ascending=False))[['cliente_id','pedido_id','rango']]
```

Equivale a una ventana con PARTITION BY.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  pedido_id  rango
0           1        101    3.0
1           2        102    1.0
2           1        103    1.0
3           3        104    2.0
4           2        105    2.0
5           3        106    1.0
6           1        107    1.0
```

## Para recordar

Equivale a una ventana con PARTITION BY.
