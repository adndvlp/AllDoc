---
titulo: Fechas y timestamps
orden: 80
busqueda:
  - date_trunc
  - date_format
  - datediff
  - year
  - month
  - current_date
plantilla: curso
---

## Explicación

DATE representa un día y TIMESTAMP un instante según semántica de tipo y sesión. date_trunc agrupa periodos; datediff calcula días entre fechas; add_months desplaza meses.

## Ejemplo [1] · Calcular ventas mensuales

```sql
SELECT date_format(order_date, 'yyyy-MM') AS mes, SUM(amount) AS ventas
FROM orders WHERE status = 'completed' GROUP BY 1 ORDER BY 1;
```

### Resultado

2026-08: 300.00; 2026-09: 650.00.

## Para recordar

Agrupa por año y mes, no solo por número de mes.
