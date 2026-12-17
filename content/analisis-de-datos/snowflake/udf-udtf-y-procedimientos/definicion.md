---
titulo: UDF, UDTF y procedimientos
orden: 10
busqueda:
  - UDF, UDTF y procedimientos
  - Definición
  - crear una función sql reutilizable
plantilla: curso
---

## Explicación

Una UDF devuelve un valor por llamada, una UDTF devuelve filas y un stored procedure encapsula operaciones ejecutables con CALL.

## Ejemplo [1] · Crear una función SQL reutilizable

```sql
CREATE OR REPLACE FUNCTION DEMO_TAX(x NUMBER) RETURNS NUMBER LANGUAGE SQL AS $$ x*0.16 $$;
SELECT DEMO_TAX(100);
```

### Resultado

16\.

## Para recordar

Usa funciones para transformar expresiones; procedimientos para flujos con efectos y control.
