---
titulo: Consultar archivos y metadatos
orden: 20
busqueda:
  - Consultar archivos y metadatos
  - inspeccionar csv antes de cargar
plantilla: curso
---

## Explicación

Las columnas $1, $2... representan campos del archivo; METADATA$FILENAME y METADATA$FILE_ROW_NUMBER identifican su origen.

## Ejemplo [1] · Inspeccionar CSV antes de cargar

```sql
SELECT $1::NUMBER AS ID,$3::NUMBER AS AMOUNT,METADATA$FILENAME AS FILE_NAME,METADATA$FILE_ROW_NUMBER AS LINE FROM @DEMO_STAGE/ventas.csv (FILE_FORMAT=>DEMO_CSV) ORDER BY ID;
```

### Resultado

IDs 201 y 202, montos 80 y 120, nombre de archivo y número de fila registrados por Snowflake.

## Para recordar

Guarda trazabilidad al cargar si necesitas investigar errores.

## Nota

Requiere DEMO_STAGE/ventas.csv y DEMO_CSV.
