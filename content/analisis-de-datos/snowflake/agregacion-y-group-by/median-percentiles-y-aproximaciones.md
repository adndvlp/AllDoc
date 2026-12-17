---
titulo: MEDIAN, percentiles y aproximaciones
orden: 80
busqueda:
  - MEDIAN, percentiles y aproximaciones
  - medir distribución de importes
plantilla: curso
---

## Explicación

MEDIAN obtiene el centro; PERCENTILE_CONT interpola un percentil; APPROX_COUNT_DISTINCT estima cardinalidad.

## Ejemplo [1] · Medir distribución de importes

```sql
SELECT MEDIAN(AMOUNT), PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY AMOUNT), APPROX_COUNT_DISTINCT(CUSTOMER_ID) FROM ORDERS WHERE STATUS='completed';
```

### Resultado

200, 200 y una estimación cercana a 4.

## Para recordar

Un percentil no es un porcentaje de ventas; una estimación no es un conteo exacto.
