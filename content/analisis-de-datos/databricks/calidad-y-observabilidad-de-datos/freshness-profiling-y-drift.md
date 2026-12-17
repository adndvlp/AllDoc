---
titulo: Freshness, profiling y drift
orden: 40
busqueda:
  - freshness
  - profiling
  - drift
  - anomaly detection
plantilla: curso
---

## Explicación

Freshness mide antigüedad de datos; profiling resume distribución, nulos y otras métricas. Drift indica cambio en distribuciones respecto a una referencia.

## Ejemplo [1] · Medir la última fecha de pedidos

```sql
SELECT MAX(order_date) AS ultimo,DATEDIFF(DATE'2026-09-12',MAX(order_date)) AS atraso FROM orders;
```

### Resultado

ultimo=2026-09-10, atraso=2 días.

## Para recordar

Una anomalía requiere contexto antes de clasificarse como error.

## Nota

La fecha fija simula una evaluación reproducible; en producción usarías una fecha de referencia acordada.
