---
titulo: Series temporales y resampling
orden: 30
busqueda:
  - time series
  - date_trunc
  - moving average
  - resampling
plantilla: curso
---

## Explicación

El análisis temporal agrupa por intervalos y calcula comparaciones; resampling ajusta la frecuencia de observaciones. Para fechas faltantes puede necesitarse un calendario.

## Ejemplo [1] · Comparar ventas mensuales

```sql
WITH m AS (SELECT date_trunc('MONTH',order_date) AS mes,SUM(amount) AS ventas FROM orders WHERE status='completed' GROUP BY 1)
SELECT mes,ventas,ventas-LAG(ventas) OVER(ORDER BY mes) AS cambio FROM m ORDER BY mes;
```

### Resultado

Agosto 300, cambio NULL; septiembre 650, cambio 350.

## Para recordar

Un día sin fila no equivale a ventas de cero sin una regla explícita.
