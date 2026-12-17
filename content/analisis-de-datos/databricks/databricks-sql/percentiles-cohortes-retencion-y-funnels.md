---
titulo: Percentiles, cohortes, retención y funnels
orden: 270
busqueda:
  - percentile
  - cohort
  - retention
  - funnel
  - KPI
plantilla: curso
---

## Explicación

Las métricas analíticas describen distribución y comportamiento. Un percentil localiza un punto de la distribución; una cohorte reúne entidades por evento inicial y un funnel mide pasos ordenados.

## Ejemplo [1] · Calcular mediana y tasa de finalización

```sql
SELECT percentile_approx(amount,0.5) AS p50, ROUND(100.0*COUNT_IF(status='completed')/COUNT(*),2) AS pct FROM orders;
```

### Resultado

p50 aproximado (100 con la configuración habitual; puede variar según precisión); pct=75.00.

## Para recordar

Define población, periodo, granularidad y denominador antes de calcular.
