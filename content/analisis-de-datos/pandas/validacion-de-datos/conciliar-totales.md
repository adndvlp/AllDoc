---
titulo: Conciliar totales
orden: 40
busqueda:
  - conciliar totales
  - verificar monto contra líneas
  - pandas validación de datos
plantilla: curso
---

## Explicación

Agrega datos al nivel correcto antes de comparar dos fuentes.

## Ejemplo [1] · Verificar monto contra líneas

```python probar
t = detalle.assign(ingreso=detalle['cantidad']*detalle['precio_unitario']).groupby('pedido_id')['ingreso'].sum()
pedidos.set_index('pedido_id')['monto'].eq(t).all()
```

No sumes el monto de pedido después de multiplicar sus filas por detalle.

### Resultado · Ver resultado en pandas 2.2.3

```text
True
```

## Para recordar

No sumes el monto de pedido después de multiplicar sus filas por detalle.
