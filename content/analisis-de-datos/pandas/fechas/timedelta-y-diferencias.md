---
titulo: Timedelta y diferencias
orden: 50
busqueda:
  - timedelta y diferencias
  - calcular días desde alta hasta pedido
  - pandas fechas
plantilla: curso
---

## Explicación

Restar fechas produce duraciones; dt.days extrae días enteros.

## Ejemplo [1] · Calcular días desde alta hasta pedido

```python probar
t = pedidos.merge(clientes[['cliente_id','alta']],on='cliente_id')
t.assign(dias=(t['fecha']-t['alta']).dt.days)[['pedido_id','dias']].sort_values('pedido_id')
```

No restes cadenas para obtener días.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  dias
0        101    31
1        102    27
2        103    32
3        104    24
4        105    29
5        106    50
6        107    60
```

## Para recordar

No restes cadenas para obtener días.
