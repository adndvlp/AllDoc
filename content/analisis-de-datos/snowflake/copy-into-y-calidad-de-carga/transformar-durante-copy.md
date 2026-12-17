---
titulo: Transformar durante COPY
orden: 40
busqueda:
  - Transformar durante COPY
  - cargar solo id e importe
plantilla: curso
---

## Explicación

COPY puede seleccionar campos y aplicar transformaciones compatibles antes de insertar.

## Ejemplo [1] · Cargar solo ID e importe

```sql
CREATE OR REPLACE TABLE DEMO_MINI(ID NUMBER,AMOUNT NUMBER(12,2));
COPY INTO DEMO_MINI FROM (SELECT $1::NUMBER,$3::NUMBER(12,2) FROM @DEMO_STAGE/ventas.csv) FILE_FORMAT=(FORMAT_NAME=DEMO_CSV);
SELECT * FROM DEMO_MINI ORDER BY ID;
```

### Resultado

201:80,202:120.

## Para recordar

Usa una tabla de destino con columnas y tipos correspondientes.

## Nota

Requiere el CSV compartido en el stage.
