---
titulo: Append, overwrite y merge
orden: 40
busqueda:
  - append
  - overwrite
  - merge
  - load
plantilla: curso
---

## Explicación

Append añade filas, overwrite reemplaza datos y merge aplica cambios por clave. Elige según el contrato del destino.

## Ejemplo [1] · Recalcular una tabla Gold

```sql
CREATE OR REPLACE TABLE lab_gold AS SELECT customer_id,SUM(amount) AS ventas FROM orders WHERE status='completed' GROUP BY customer_id;
SELECT * FROM lab_gold ORDER BY customer_id;
```

### Resultado

(1,300),(2,450),(3,100),(4,100).

## Para recordar

Append puede duplicar un lote reintentado.
