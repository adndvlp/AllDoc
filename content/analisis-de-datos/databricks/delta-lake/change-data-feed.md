---
titulo: Change Data Feed
orden: 60
busqueda:
  - CDF
  - table_changes
  - _change_type
  - _commit_version
plantilla: curso
---

## Explicación

CDF permite leer cambios de filas entre versiones, con metadatos de tipo de cambio y commit. Sirve para propagar cambios incrementales.

## Ejemplo [1] · Leer los cambios de un UPDATE

```sql
CREATE TABLE lab_cdf_once USING DELTA TBLPROPERTIES (delta.enableChangeDataFeed=true) AS SELECT order_id,amount FROM orders;
UPDATE lab_cdf_once SET amount=110 WHERE order_id=101;
SELECT order_id,amount,_change_type FROM table_changes('lab_cdf_once',1,1) ORDER BY _change_type;
```

### Resultado

101 con preimage=100.00 y postimage=110.00.

## Para recordar

Activa CDF antes de los cambios que necesitas capturar.

## Nota

Tabla nueva, creación versión 0 y UPDATE versión 1; usa un nombre nuevo al repetir. Los cambios tienen retención limitada.
