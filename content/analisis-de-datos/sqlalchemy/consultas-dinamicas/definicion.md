---
titulo: Consultas dinámicas y compilación
orden: 10
busqueda:
  - Definición
  - Aplicar un filtro opcional
plantilla: curso
---

## Explicación

Las sentencias de Core son composables: métodos como where() devuelven una nueva sentencia. compile() permite inspeccionar su SQL.

## Ejemplo [1] · Aplicar un filtro opcional

```python probar
minimo=200
s=select(pedidos.c.id,pedidos.c.monto)
if minimo is not None:
    s=s.where(pedidos.c.monto>=minimo)
ver(s.order_by(pedidos.c.id))
```

Reasigna la sentencia cuando añadas condiciones.

### Resultado · Ver resultado

```text
('id', 'monto')
[(102, 200), (103, 200), (105, 300)]
```

## Para recordar

Reasigna la sentencia cuando añadas condiciones.
