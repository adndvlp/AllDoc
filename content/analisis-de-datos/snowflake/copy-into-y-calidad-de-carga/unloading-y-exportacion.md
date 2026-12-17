---
titulo: Unloading y exportación
orden: 70
busqueda:
  - Unloading y exportación
  - exportar pedidos completados
plantilla: curso
---

## Explicación

COPY INTO @stage escribe datos de una tabla o consulta en archivos de salida.

## Ejemplo [1] · Exportar pedidos completados

```sql
COPY INTO @DEMO_STAGE/export/demo_done.csv FROM (SELECT ORDER_ID,AMOUNT FROM ORDERS WHERE STATUS='completed' ORDER BY ORDER_ID) FILE_FORMAT=(TYPE=CSV COMPRESSION=NONE) HEADER=TRUE SINGLE=TRUE OVERWRITE=TRUE;
LIST @DEMO_STAGE/export/;
```

### Resultado

Archivo de salida con encabezado y seis filas, si el stage existe.

## Para recordar

Usa un prefijo de salida distinto al de entrada; protege datos sensibles antes de exportar.
