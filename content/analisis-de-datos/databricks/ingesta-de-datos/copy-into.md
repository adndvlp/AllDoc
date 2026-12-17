---
titulo: COPY INTO
orden: 30
busqueda:
  - copy into
  - fileformat
  - idempotent
  - cargar pedidos CSV
plantilla: curso
---

## Explicación

COPY INTO carga archivos a una tabla Delta y evita volver a cargar archivos ya procesados por defecto. Es apropiado para ingestas de archivos relativamente sencillas.

## Ejemplo [1] · Cargar pedidos CSV

```sql
CREATE TABLE IF NOT EXISTS lab_copy (order_id INT,customer_id INT,amount DECIMAL(10,2),order_date DATE,status STRING,coupon_code STRING) USING DELTA;
COPY INTO lab_copy FROM '/Volumes/<catalogo>/alldoc_lab/lab_files/orders_csv'
FILEFORMAT = CSV FORMAT_OPTIONS ('header'='true');
SELECT COUNT(*) FROM lab_copy;
```

### Resultado

8 en una tabla nueva; repetir con los mismos archivos conserva 8.

## Para recordar

El seguimiento de archivos no deduplica registros de negocio repetidos.

## Nota

Sustituye \<catalogo>, usa los CSV preparados y no regeneres archivos entre ejecuciones. Verifica el esquema de destino.
