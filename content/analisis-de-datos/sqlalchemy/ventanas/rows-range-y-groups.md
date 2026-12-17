---
titulo: ROWS, RANGE y GROUPS
orden: 60
busqueda:
  - ROWS, RANGE y GROUPS
  - Acumular ventas fila por fila
plantilla: curso
---

## Explicación

El marco determina qué filas participan en cada cálculo de ventana. rows=(None,0) va desde la primera fila hasta la actual; range_ y groups usan valores o grupos de pares.

## Ejemplo [1] · Acumular ventas fila por fila

```python probar
w=func.sum(pedidos.c.monto).over(order_by=[pedidos.c.fecha,pedidos.c.id],rows=(None,0))
ver(select(pedidos.c.id,pedidos.c.monto,w.label("acumulado")).where(pedidos.c.estado=="completed").order_by(pedidos.c.fecha,pedidos.c.id))
```

Sin marco explícito, ORDER BY suele incluir empates del valor actual por defecto.

### Resultado · Ver resultado

```text
('id', 'monto', 'acumulado')
[(101, 100, 100), (102, 200, 300), (103, 200, 500), (105, 300, 800), (106, 100, 900)]
```

## Para recordar

Sin marco explícito, ORDER BY suele incluir empates del valor actual por defecto.

## Nota

groups se incorporó en SQLAlchemy 2.0.40; el soporte SQL del marco depende del motor.
