---
titulo: Feature engineering y Feature Store
orden: 50
busqueda:
  - feature engineering
  - feature table
  - feature store
  - point-in-time
plantilla: curso
---

## Explicación

Las feature tables contienen variables reutilizables con claves y, cuando aplica, timestamps para entrenamiento e inferencia.

## Ejemplo [1] · Preparar variables de cliente

```sql
SELECT customer_id,COUNT(*) AS n,SUM(amount) AS monto FROM orders WHERE status='completed' AND order_date<DATE'2026-09-01' GROUP BY customer_id;
```

### Resultado

(1,2,300).

## Para recordar

Las features temporales deben calcularse con información disponible en el momento de predicción.

## Nota

Para registrar como feature table, añade requisitos de claves y metadatos del servicio compatible.
