---
titulo: BI y capa semántica
orden: 10
busqueda:
  - BI y capa semántica
  - Definición
  - publicar ventas mensuales
plantilla: curso
---

## Explicación

BI convierte datos en informes y dashboards; una capa semántica centraliza definiciones de entidades y métricas para mantener coherencia.

## Ejemplo [1] · Publicar ventas mensuales

```sql
CREATE OR REPLACE VIEW DEMO_MONTHLY AS SELECT DATE_TRUNC('MONTH',ORDER_DATE) AS M,SUM(AMOUNT) AS SALES FROM ORDERS WHERE STATUS='completed' GROUP BY 1;
SELECT * FROM DEMO_MONTHLY ORDER BY M;
```

### Resultado

Febrero:600, marzo:700.

## Para recordar

Una métrica debe tener definición, granularidad, filtros y periodo claros.
