---
titulo: sum(), avg(), min() y max()
orden: 30
busqueda:
  - sum(), avg(), min() y max()
  - Resumir pedidos completados
plantilla: curso
---

## Explicación

Calculan suma, promedio y extremos de un grupo. Generalmente ignoran NULL.

## Ejemplo [1] · Resumir pedidos completados

```python probar
ver(select(func.sum(pedidos.c.monto).label("suma"),func.avg(pedidos.c.monto).label("promedio"),func.min(pedidos.c.monto).label("min"),func.max(pedidos.c.monto).label("max")).where(pedidos.c.estado=="completed"))
```

SUM de cero filas devuelve NULL, no cero.

### Resultado · Ver resultado

```text
('suma', 'promedio', 'min', 'max')
[(900, 180.0, 100, 300)]
```

## Para recordar

SUM de cero filas devuelve NULL, no cero.
