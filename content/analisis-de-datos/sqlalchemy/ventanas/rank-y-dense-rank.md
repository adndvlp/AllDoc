---
titulo: rank() y dense_rank()
orden: 40
busqueda:
  - rank() y dense_rank()
  - Comparar dos rankings
plantilla: curso
---

## Explicación

rank() deja saltos tras empates; dense_rank() no. Ambos asignan el mismo rango a valores empatados.

## Ejemplo [1] · Comparar dos rankings

```python probar
r=func.rank().over(order_by=pedidos.c.monto.desc())
d=func.dense_rank().over(order_by=pedidos.c.monto.desc())
ver(select(pedidos.c.id,pedidos.c.monto,r.label("rango"),d.label("denso")).order_by(pedidos.c.monto.desc(),pedidos.c.id))
```

No añadas un ID al orden interno si quieres conservar empates por monto.

### Resultado · Ver resultado

```text
('id', 'monto', 'rango', 'denso')
[(105, 300, 1, 1), (102, 200, 2, 2), (103, 200, 2, 2), (101, 100, 4, 3), (106, 100, 4, 3), (107, 80, 6, 4), (104, 50, 7, 5)]
```

## Para recordar

No añadas un ID al orden interno si quieres conservar empates por monto.
