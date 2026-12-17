---
titulo: Subconsultas y EXISTS
orden: 10
busqueda:
  - Definición
  - Filtrar montos superiores al promedio
plantilla: curso
---

## Explicación

Una subconsulta es una sentencia usada dentro de otra. subquery() crea un origen de filas y scalar_subquery() una expresión de un valor.

## Ejemplo [1] · Filtrar montos superiores al promedio

```python probar
prom=select(func.avg(pedidos.c.monto)).scalar_subquery()
ver(select(pedidos.c.id,pedidos.c.monto).where(pedidos.c.monto>prom).order_by(pedidos.c.id))
```

Usa la variante que corresponde al lugar de la consulta.

### Resultado · Ver resultado

```text
('id', 'monto')
[(102, 200), (103, 200), (105, 300)]
```

## Para recordar

Usa la variante que corresponde al lugar de la consulta.
