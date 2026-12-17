---
titulo: Streams y CDC
orden: 10
busqueda:
  - Streams y CDC
  - Definición
  - crear stream y detectar inserción
plantilla: curso
---

## Explicación

Un stream expone cambios desde un offset de una tabla u objeto compatible, facilitando procesamiento incremental (CDC).

## Ejemplo [1] · Crear stream y detectar inserción

```sql
CREATE OR REPLACE TABLE DEMO_CDC(ID NUMBER,AMOUNT NUMBER);
CREATE OR REPLACE STREAM DEMO_STREAM ON TABLE DEMO_CDC;
INSERT INTO DEMO_CDC VALUES(1,10);
SELECT ID,METADATA$ACTION,METADATA$ISUPDATE FROM DEMO_STREAM;
```

### Resultado

1, INSERT, FALSE.

## Para recordar

Consultar un stream no consume su offset; una transacción DML que lo consume y confirma sí lo avanza.
