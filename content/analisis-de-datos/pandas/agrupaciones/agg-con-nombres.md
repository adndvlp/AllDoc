---
titulo: agg con nombres
orden: 30
busqueda:
  - agg con nombres
  - crear un resumen de clientes
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Permite asignar nombres claros a métricas de distintas columnas.

## Ejemplo [1] · Crear un resumen de clientes

```python probar
pedidos.groupby('cliente_id',as_index=False).agg(total=('monto','sum'),pedidos=('pedido_id','size'),promedio=('monto','mean')).round(2)
```

Cada par contiene columna y función.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  total  pedidos  promedio
0           1    400        3    133.33
1           2    250        2    125.00
2           3    500        2    250.00
```

## Para recordar

Cada par contiene columna y función.
