---
titulo: Stored Procedures y derechos
orden: 40
busqueda:
  - Stored Procedures y derechos
  - crear procedimiento sql que devuelve conteo
plantilla: curso
---

## Explicación

Un procedimiento puede ejecutar SQL y lógica procedimental; EXECUTE AS OWNER o CALLER define el contexto de derechos.

## Ejemplo [1] · Crear procedimiento SQL que devuelve conteo

```sql
CREATE OR REPLACE PROCEDURE DEMO_COUNT() RETURNS NUMBER LANGUAGE SQL EXECUTE AS CALLER AS $$
DECLARE n NUMBER;
BEGIN
 SELECT COUNT(*) INTO :n FROM ORDERS;
 RETURN n;
END;
$$;
CALL DEMO_COUNT();
```

### Resultado

8\.

## Para recordar

No expongas privilegios del propietario sin limitar y validar entradas.
