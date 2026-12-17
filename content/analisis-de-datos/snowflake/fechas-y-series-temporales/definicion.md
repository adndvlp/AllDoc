---
titulo: Fechas y series temporales
orden: 10
busqueda:
  - Fechas y series temporales
  - Definición
  - ventas mensuales
plantilla: curso
---

## Explicación

Las funciones de fechas extraen componentes, agrupan periodos y calculan diferencias.

## Ejemplo [1] · Ventas mensuales

```sql
SELECT DATE_TRUNC('MONTH',ORDER_DATE) AS MONTH, SUM(AMOUNT) AS SALES FROM ORDERS WHERE STATUS='completed' GROUP BY 1 ORDER BY 1;
```

### Resultado

2026-02-01:600; 2026-03-01:700.

## Para recordar

Mantén DATE/TIMESTAMP en lugar de cadenas para comparar.
