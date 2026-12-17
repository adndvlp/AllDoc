---
titulo: AT y BEFORE
orden: 20
busqueda:
  - AT y BEFORE
  - ver el importe antes de una actualización
plantilla: curso
---

## Explicación

AT consulta un instante histórico; BEFORE recupera el estado anterior a un punto o sentencia.

## Ejemplo [1] · Ver el importe antes de una actualización

```sql
CREATE OR REPLACE TABLE DEMO_HISTORY CLONE ORDERS;
UPDATE DEMO_HISTORY SET AMOUNT=999 WHERE ORDER_ID=101;
SET QID=LAST_QUERY_ID();
SELECT AMOUNT FROM DEMO_HISTORY BEFORE(STATEMENT=>$QID) WHERE ORDER_ID=101;
```

### Resultado

100, siempre que Time Travel esté habilitado y el estado anterior siga retenido.

## Para recordar

El identificador de consulta y la retención deben ser válidos.
