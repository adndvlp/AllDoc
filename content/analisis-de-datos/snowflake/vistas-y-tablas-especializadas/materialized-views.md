---
titulo: Materialized Views
orden: 30
busqueda:
  - Materialized Views
  - materializar un filtro repetido
plantilla: curso
---

## Explicación

Una vista materializada mantiene resultados persistidos para consultas compatibles y requiere mantenimiento automático.

## Ejemplo [1] · Materializar un filtro repetido

```sql
CREATE MATERIALIZED VIEW IF NOT EXISTS DEMO_MV AS SELECT ORDER_ID,AMOUNT FROM ORDERS WHERE STATUS='completed';
SELECT SUM(AMOUNT) FROM DEMO_MV;
DROP MATERIALIZED VIEW IF EXISTS DEMO_MV;
```

### Resultado

1300; al finalizar se elimina la vista de prueba.

## Para recordar

A diferencia de una vista normal, consume almacenamiento y mantenimiento; existen restricciones de SQL.

## Nota

Requiere edición y permisos compatibles; genera consumo adicional.
