---
titulo: Cohortes, retención y funnels
orden: 50
busqueda:
  - cohort
  - retention
  - funnel
  - conversion
plantilla: curso
---

## Explicación

Las cohortes agrupan entidades por evento inicial; retención mide regreso a un periodo posterior; un funnel mide progresión por pasos definidos.

## Ejemplo [1] · Identificar primera compra y cohortes

```sql
WITH primeras AS (SELECT customer_id,MIN(order_date) AS primera FROM orders WHERE status='completed' GROUP BY customer_id)
SELECT date_format(primera,'yyyy-MM') AS cohorte,COUNT(*) AS clientes FROM primeras GROUP BY 1 ORDER BY 1;
```

### Resultado

2026-08: 1; 2026-09: 3.

## Para recordar

Cada paso necesita población y denominador explícitos.

## Nota

Para retención une estas cohortes con compras posteriores; no confundas pedidos con clientes.
