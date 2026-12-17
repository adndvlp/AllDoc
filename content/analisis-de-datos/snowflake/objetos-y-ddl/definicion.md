---
titulo: Objetos y DDL
orden: 10
busqueda:
  - Objetos y DDL
  - Definición
  - crear una tabla desde una consulta
plantilla: curso
---

## Explicación

DDL define objetos de la base de datos; CREATE, ALTER y DROP cambian su estructura.

## Ejemplo [1] · Crear una tabla desde una consulta

```sql
CREATE OR REPLACE TABLE DEMO_DONE AS SELECT * FROM ORDERS WHERE STATUS='completed';
SELECT COUNT(*) FROM DEMO_DONE;
```

### Resultado

6 filas; ORDERS permanece intacta.

## Para recordar

DDL normalmente confirma una transacción activa y se ejecuta en su propia transacción.
