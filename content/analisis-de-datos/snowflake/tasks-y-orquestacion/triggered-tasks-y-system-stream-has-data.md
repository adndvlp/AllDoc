---
titulo: Triggered Tasks y SYSTEM$STREAM_HAS_DATA
orden: 30
busqueda:
  - Triggered Tasks y SYSTEM$STREAM_HAS_DATA
  - vincular el stream append-only a una tarea
plantilla: curso
---

## Explicación

Una triggered task puede ejecutar trabajo cuando un stream contiene cambios, evitando sondeos continuos en la consulta de negocio.

## Ejemplo [1] · Vincular el stream append-only a una tarea

```sql
CREATE OR REPLACE TABLE DEMO_CDC(ID NUMBER);
CREATE OR REPLACE STREAM DEMO_STREAM ON TABLE DEMO_CDC APPEND_ONLY=TRUE;
CREATE OR REPLACE TABLE DEMO_CDC_OUT(ID NUMBER);
CREATE OR REPLACE TASK DEMO_TRIGGER WAREHOUSE=ALLDOC_WH WHEN SYSTEM$STREAM_HAS_DATA('DEMO_STREAM') AS INSERT INTO DEMO_CDC_OUT SELECT ID FROM DEMO_STREAM;
```

### Resultado

Task suspendida y preparada; al reanudarla e insertar un ID en DEMO_CDC, puede consumirlo y guardarlo en DEMO_CDC_OUT.

## Para recordar

La condición puede dar falsos positivos; el DML debe tolerar lotes vacíos.

## Nota

Activar solo en laboratorio y suspender al terminar.
