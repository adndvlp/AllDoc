---
titulo: MERGE y upsert
orden: 30
busqueda:
  - MERGE y upsert
  - actualizar o insertar una venta
plantilla: curso
---

## Explicación

MERGE modifica o inserta registros según una clave de coincidencia; también puede eliminar con una rama adecuada.

## Ejemplo [1] · Actualizar o insertar una venta

```sql
CREATE OR REPLACE TABLE DEMO_MERGE(ID NUMBER,AMOUNT NUMBER);
INSERT INTO DEMO_MERGE VALUES(1,10);
MERGE INTO DEMO_MERGE t USING (SELECT COLUMN1 AS ID,COLUMN2 AS AMOUNT FROM VALUES(1,20),(2,30)) s ON t.ID=s.ID WHEN MATCHED THEN UPDATE SET t.AMOUNT=s.AMOUNT WHEN NOT MATCHED THEN INSERT(ID,AMOUNT) VALUES(s.ID,s.AMOUNT);
SELECT * FROM DEMO_MERGE ORDER BY ID;
```

### Resultado

1:20, 2:30.

## Para recordar

Deduplica la fuente antes de MERGE para evitar resultados no deterministas.
