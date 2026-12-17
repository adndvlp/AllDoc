---
titulo: CREATE, ALTER, DROP y TRUNCATE
orden: 20
busqueda:
  - CREATE, ALTER, DROP y TRUNCATE
  - modificar una tabla aislada
plantilla: curso
---

## Explicación

CREATE crea objetos, ALTER modifica estructura, DROP elimina el objeto y TRUNCATE vacía sus filas.

## Ejemplo [1] · Modificar una tabla aislada

```sql
CREATE OR REPLACE TABLE DEMO_DDL(ID NUMBER);
ALTER TABLE DEMO_DDL ADD COLUMN LABEL VARCHAR;
ALTER TABLE DEMO_DDL RENAME COLUMN LABEL TO NAME;
INSERT INTO DEMO_DDL VALUES(1,'A');
TRUNCATE TABLE DEMO_DDL;
SELECT COUNT(*) FROM DEMO_DDL;
DROP TABLE IF EXISTS DEMO_DDL;
```

### Resultado

Conteo 0 tras vaciarla; al final el objeto ya no existe.

## Para recordar

IF EXISTS evita fallar si el objeto no existe; OR REPLACE puede reemplazar datos y permisos.
