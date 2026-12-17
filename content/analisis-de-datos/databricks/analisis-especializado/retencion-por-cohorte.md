---
titulo: Retención por cohorte
orden: 80
busqueda:
  - retention
  - cohort
  - active customers
  - denominator
plantilla: curso
---

## Explicación

La retención mide cuántas entidades de una población inicial regresan en un periodo posterior. Cuenta clientes distintos, no pedidos.

## Ejemplo [1] · Medir retención de agosto a septiembre

```sql
WITH a AS (SELECT DISTINCT customer_id FROM orders WHERE status='completed' AND date_format(order_date,'yyyy-MM')='2026-08'),
s AS (SELECT DISTINCT customer_id FROM orders WHERE status='completed' AND date_format(order_date,'yyyy-MM')='2026-09')
SELECT COUNT(*) AS inicial,COUNT(s.customer_id) AS regreso,100.0*COUNT(s.customer_id)/COUNT(*) AS pct FROM a LEFT JOIN s USING(customer_id);
```

La unión izquierda conserva a quienes compraron en agosto aunque no vuelvan en septiembre.

### Resultado

inicial=1, regreso=0, pct=0.

## Para recordar

Incluye en el denominador a todos los integrantes de la cohorte inicial.
