---
titulo: Consumir cambios y offsets
orden: 30
busqueda:
  - Consumir cambios y offsets
  - consumir inserciones de un stream
plantilla: curso
---

## Explicación

Insertar desde el stream a una tabla en una transacción confirmada avanza su offset.

## Ejemplo [1] · Consumir inserciones de un stream

```sql
CREATE OR REPLACE TABLE DEMO_CDC(ID NUMBER);
CREATE OR REPLACE STREAM DEMO_STREAM ON TABLE DEMO_CDC APPEND_ONLY=TRUE;
CREATE OR REPLACE TABLE DEMO_CDC_OUT(ID NUMBER);
INSERT INTO DEMO_CDC VALUES(1);
INSERT INTO DEMO_CDC_OUT SELECT ID FROM DEMO_STREAM;
SELECT COUNT(*) FROM DEMO_STREAM;
```

### Resultado

0 pendientes tras confirmar el INSERT; DEMO_CDC_OUT contiene 1.

## Para recordar

Crea una tabla destino por consumidor y no compartas un stream entre procesos independientes.
