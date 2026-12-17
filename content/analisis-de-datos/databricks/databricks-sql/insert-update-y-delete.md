---
titulo: INSERT, UPDATE y DELETE
orden: 250
busqueda:
  - insert into
  - update
  - delete
  - DML
plantilla: curso
---

## Explicación

DML modifica filas. INSERT agrega, UPDATE cambia valores y DELETE elimina las filas que cumplen la condición. Delta admite estas operaciones transaccionales.

## Ejemplo [1] · Cambiar una copia sin tocar el origen

```sql
CREATE OR REPLACE TABLE lab_dml AS SELECT order_id,amount FROM orders;
UPDATE lab_dml SET amount=110 WHERE order_id=101;
DELETE FROM lab_dml WHERE order_id=103;
INSERT INTO lab_dml VALUES (999,50);
SELECT * FROM lab_dml WHERE order_id IN (101,103,999) ORDER BY order_id;
```

### Resultado

(101,110.00), (999,50.00); 103 ya no está.

## Para recordar

Comprueba primero la condición con SELECT.
