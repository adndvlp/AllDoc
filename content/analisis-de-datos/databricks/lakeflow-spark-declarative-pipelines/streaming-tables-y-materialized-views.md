---
titulo: Streaming tables y materialized views
orden: 20
busqueda:
  - streaming table
  - materialized view
  - refresh
plantilla: curso
---

## Explicación

Una streaming table procesa entradas incrementales; una materialized view representa el resultado persistido de una consulta con refresh administrado.

## Ejemplo [1] · Definir una tabla de streaming desde archivos

```sql
CREATE OR REFRESH STREAMING TABLE lab_pipeline_raw AS
SELECT * FROM STREAM read_files('/Volumes/<catalogo>/alldoc_lab/lab_files/orders_csv',format=>'csv',header=>true);
```

### Resultado

En una primera actualización, 8 filas de origen.

## Para recordar

Una actualización de materialized view no siempre es incremental.

## Nota

Requiere pipeline y archivos del ejemplo de ingesta; sustituye \<catalogo>.
