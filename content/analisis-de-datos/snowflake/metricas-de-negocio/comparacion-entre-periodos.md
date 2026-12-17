---
titulo: Comparación entre periodos
orden: 40
busqueda:
  - Comparación entre periodos
  - comparar ventas mensuales
plantilla: curso
---

## Explicación

Una métrica por periodo puede compararse con la anterior mediante LAG; el crecimiento se divide entre el periodo base.

## Ejemplo [1] · Comparar ventas mensuales

```sql
WITH m AS (SELECT DATE_TRUNC('MONTH',ORDER_DATE) AS M,SUM(AMOUNT) AS SALES FROM ORDERS WHERE STATUS='completed' GROUP BY 1), p AS (SELECT *,LAG(SALES) OVER(ORDER BY M) AS PREV FROM m) SELECT M,SALES,PREV,ROUND(100*(SALES-PREV)/NULLIF(PREV,0),2) AS GROWTH FROM p ORDER BY M;
```

### Resultado

Febrero:600,NULL,NULL; marzo:700,600,16.67%.

## Para recordar

Si faltan periodos, crea calendario antes de LAG si necesitas meses consecutivos.
