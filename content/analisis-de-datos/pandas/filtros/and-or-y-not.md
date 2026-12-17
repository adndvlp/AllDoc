---
titulo: AND, OR y NOT
orden: 30
busqueda:
  - and
  - or y not
  - filtrar ventas grandes o canceladas
  - pandas filtros
plantilla: curso
---

## Explicación

Combina máscaras con &, | y `~`; cada comparación necesita paréntesis.

## Ejemplo [1] · Filtrar ventas grandes o canceladas

```python probar
pedidos.loc[((pedidos['monto'] >= 200) & (pedidos['estado'] == 'completado')) | (pedidos['estado'] == 'cancelado'), ['pedido_id','monto','estado']]
```

and y or de Python no combinan Series elemento por elemento.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto      estado
1        102    200  completado
2        103    150   cancelado
3        104    200  completado
4        105     50   cancelado
5        106    300  completado
```

## Para recordar

and y or de Python no combinan Series elemento por elemento.
