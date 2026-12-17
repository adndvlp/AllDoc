---
titulo: Cuotas por grupo
orden: 40
busqueda:
  - cuotas por grupo
  - calcular participación de cada pedido en gasto del cliente
  - pandas métricas de negocio
plantilla: curso
---

## Explicación

Divide la métrica de cada entidad por el total del grupo correspondiente.

## Ejemplo [1] · Calcular participación de cada pedido en gasto del cliente

```python probar
t = pedidos.assign(cuota=pedidos['monto']/pedidos.groupby('cliente_id')['monto'].transform('sum'))
t[['pedido_id','cliente_id','cuota']].round(3)
```

No confundas cuota con tasa de crecimiento.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id  cuota
0        101           1  0.250
1        102           2  0.800
2        103           1  0.375
3        104           3  0.400
4        105           2  0.200
5        106           3  0.600
6        107           1  0.375
```

## Para recordar

No confundas cuota con tasa de crecimiento.
