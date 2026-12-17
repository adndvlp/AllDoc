---
titulo: Cohortes, retención y métricas temporales
orden: 60
busqueda:
  - Cohortes
  - retención y métricas temporales
  - identificar mes de primera compra
  - etl y modelado
plantilla: curso
---

## Explicación

Una cohorte agrupa entidades por fecha de inicio; retención mide actividad posterior. Funnels miden avance entre eventos definidos.

## Ejemplo [1] · Identificar mes de primera compra

```python
orders.where("status = 'completed'").groupBy("customer_id").agg(F.trunc(F.min("order_date"),"month").alias("cohort")).orderBy("customer_id").show()
```

### Resultado

(1,2026-08-01),(2,2026-08-01),(3,2026-09-01).

## Para recordar

Define población, periodo y denominador antes de escribir código.
