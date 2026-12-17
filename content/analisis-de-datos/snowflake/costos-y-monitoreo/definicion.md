---
titulo: Costos y monitoreo
orden: 10
busqueda:
  - Costos y monitoreo
  - Definición
  - ver uso de warehouses
plantilla: curso
---

## Explicación

El costo combina cómputo medido en créditos, almacenamiento y otros servicios o transferencias según modalidad.

## Ejemplo [1] · Ver uso de warehouses

```sql
SELECT WAREHOUSE_NAME,SUM(CREDITS_USED) AS CREDITS FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY WHERE START_TIME>=DATEADD(DAY,-7,CURRENT_TIMESTAMP()) GROUP BY 1 ORDER BY 2 DESC;
```

### Resultado

Consumo por warehouse de los últimos siete días, sujeto a latencia y permisos.

## Para recordar

Créditos no equivalen a una moneda fija; el contrato y la región importan.

## Nota

No es una factura completa; algunos servicios se miden aparte.
