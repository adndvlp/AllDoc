---
titulo: Partitioning, liquid clustering y Z-ORDER
orden: 80
busqueda:
  - partition by
  - cluster by
  - zorder
  - data skipping
plantilla: curso
---

## Explicación

El particionado físico separa archivos por claves; liquid clustering reorganiza datos según claves flexibles; Z-ORDER aproxima valores de columnas en tablas Delta sin liquid clustering.

## Ejemplo [1] · Crear una tabla con clustering

```sql
CREATE OR REPLACE TABLE lab_cluster CLUSTER BY (customer_id,order_date) AS SELECT * FROM orders;
OPTIMIZE lab_cluster;
```

### Resultado

Tabla con claves de clustering y operación de optimización; con 8 filas no se espera mejora medible.

## Para recordar

No combines liquid clustering con particionado ni ZORDER en la misma tabla.

## Nota

Requiere Runtime/warehouse compatible. Para tablas sin liquid clustering se puede usar OPTIMIZE ... ZORDER BY (...).
