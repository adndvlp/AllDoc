---
titulo: Databricks AI/BI
orden: 10
busqueda:
  - AI/BI
  - dashboards
  - SQL Warehouse
  - business intelligence
plantilla: curso
---

## Explicación

AI/BI reúne consultas, dashboards y experiencias de análisis asistido. Databricks SQL ejecuta las consultas sobre datos gobernados.

## Ejemplo [1] · Crear el indicador de ventas completadas

```sql
SELECT SUM(amount) AS ventas FROM orders WHERE status='completed';
```

### Resultado

950.00.

## Para recordar

Un dashboard consume resultados; las reglas de negocio deben ser consistentes.
