---
titulo: Standard y Append-only Streams
orden: 20
busqueda:
  - Standard y Append-only Streams
  - observar una actualización
plantilla: curso
---

## Explicación

Standard captura el delta neto de inserciones y eliminaciones, incluidas actualizaciones; append-only captura inserciones de tablas compatibles.

## Ejemplo [1] · Observar una actualización

```sql
CREATE OR REPLACE TABLE DEMO_CDC(ID NUMBER,AMOUNT NUMBER);
INSERT INTO DEMO_CDC VALUES(1,10);
CREATE OR REPLACE STREAM DEMO_STREAM ON TABLE DEMO_CDC;
UPDATE DEMO_CDC SET AMOUNT=20 WHERE ID=1;
SELECT AMOUNT,METADATA$ACTION,METADATA$ISUPDATE FROM DEMO_STREAM ORDER BY AMOUNT;
```

### Resultado

10:DELETE,TRUE y 20:INSERT,TRUE.

## Para recordar

Append-only no sirve para replicar borrados o modificaciones.
