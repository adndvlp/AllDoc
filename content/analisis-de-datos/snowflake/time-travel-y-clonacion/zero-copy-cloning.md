---
titulo: Zero-copy Cloning
orden: 40
busqueda:
  - Zero-copy Cloning
  - probar una modificación sin tocar origen
plantilla: curso
---

## Explicación

CLONE crea una copia lógica de un objeto compatible compartiendo inicialmente almacenamiento, hasta que las modificaciones divergen.

## Ejemplo [1] · Probar una modificación sin tocar origen

```sql
CREATE OR REPLACE TABLE DEMO_CLONE CLONE ORDERS;
UPDATE DEMO_CLONE SET AMOUNT=999 WHERE ORDER_ID=101;
SELECT (SELECT AMOUNT FROM ORDERS WHERE ORDER_ID=101) AS ORIGINAL,(SELECT AMOUNT FROM DEMO_CLONE WHERE ORDER_ID=101) AS COPY;
```

### Resultado

ORIGINAL=100, COPY=999.

## Para recordar

No significa costo cero para siempre ni que todos los objetos se clonen igual.
