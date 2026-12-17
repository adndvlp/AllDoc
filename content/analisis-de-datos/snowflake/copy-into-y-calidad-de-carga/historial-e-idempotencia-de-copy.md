---
titulo: Historial e idempotencia de COPY
orden: 60
busqueda:
  - Historial e idempotencia de COPY
  - repetir una carga
plantilla: curso
---

## Explicación

Snowflake registra archivos cargados y puede evitar su recarga; esa protección tiene límites temporales y depende del destino.

## Ejemplo [1] · Repetir una carga

```sql
CREATE OR REPLACE TABLE DEMO_REPEAT LIKE ORDERS;
COPY INTO DEMO_REPEAT FROM @DEMO_STAGE/ventas.csv FILE_FORMAT=(FORMAT_NAME=DEMO_CSV);
COPY INTO DEMO_REPEAT FROM @DEMO_STAGE/ventas.csv FILE_FORMAT=(FORMAT_NAME=DEMO_CSV);
SELECT COUNT(*) FROM DEMO_REPEAT;
```

### Resultado

2 filas, no 4, si el archivo no cambió y la metadata de carga sigue vigente.

## Para recordar

FORCE=TRUE puede duplicar filas; conserva un control de lotes y claves de negocio.
