---
titulo: Dynamic Tables
orden: 10
busqueda:
  - Dynamic Tables
  - Definición
  - mantener ventas por cliente
plantilla: curso
---

## Explicación

Una dynamic table mantiene resultados de una consulta con una meta de frescura y un warehouse de refresco.

## Ejemplo [1] · Mantener ventas por cliente

```sql
CREATE OR REPLACE DYNAMIC TABLE DEMO_DT TARGET_LAG='5 minutes' WAREHOUSE=ALLDOC_WH REFRESH_MODE=INCREMENTAL AS SELECT CUSTOMER_ID,SUM(AMOUNT) AS TOTAL FROM ORDERS WHERE STATUS='completed' GROUP BY 1;
SELECT * FROM DEMO_DT ORDER BY CUSTOMER_ID;
```

### Resultado

Tras inicialización exitosa: 1:300,2:300,3:300,4:400.

## Para recordar

No necesita definir manualmente cada paso incremental, pero no admite cualquier SQL.

## Nota

Genera consumo mientras refresca; suspende o elimina tras la prueba.
