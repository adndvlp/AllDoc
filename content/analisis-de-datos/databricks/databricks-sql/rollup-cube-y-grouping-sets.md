---
titulo: ROLLUP, CUBE y GROUPING SETS
orden: 110
busqueda:
  - subtotal
  - rollup
  - cube
  - grouping_id
plantilla: curso
---

## Explicación

ROLLUP produce subtotales jerárquicos; CUBE genera combinaciones de dimensiones; GROUPING SETS elige explícitamente los niveles a agregar.

## Ejemplo [1] · Obtener totales por estado y total general

```sql
SELECT status, GROUPING(status) AS subtotal, SUM(amount) AS total
FROM orders GROUP BY ROLLUP(status) ORDER BY subtotal, status;
```

### Resultado

cancelled=220, completed=950 y total general=1170 con subtotal=1.

## Para recordar

Un NULL de subtotal se distingue con GROUPING.
