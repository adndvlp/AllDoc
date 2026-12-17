---
titulo: Ticket promedio y cliente único
orden: 30
busqueda:
  - ticket promedio y cliente único
  - medir ticket de pedidos completados
  - pandas métricas de negocio
plantilla: curso
---

## Explicación

El ticket medio divide ingresos entre pedidos, no entre líneas de producto.

## Ejemplo [1] · Medir ticket de pedidos completados

```python probar
t = pedidos.query("estado == 'completado'")
t['monto'].sum(), t['pedido_id'].nunique(), round(t['monto'].mean(),2)
```

Cuenta identificadores distintos cuando el nivel de detalle sea inferior al pedido.

### Resultado · Ver resultado en pandas 2.2.3

```text
(950, 5, 190.0)
```

## Para recordar

Cuenta identificadores distintos cuando el nivel de detalle sea inferior al pedido.
