---
titulo: EXECUTE IMMEDIATE y binds
orden: 50
busqueda:
  - EXECUTE IMMEDIATE y binds
  - ejecutar una consulta parametrizada
plantilla: curso
---

## Explicación

USING suministra parámetros a SQL dinámico sin interpolarlos como texto.

## Ejemplo [1] · Ejecutar una consulta parametrizada

```sql
EXECUTE IMMEDIATE $$
DECLARE stmt VARCHAR DEFAULT 'SELECT COUNT(*) FROM ORDERS WHERE AMOUNT > ?';
 n NUMBER DEFAULT 200;
 rs RESULTSET;
BEGIN
 rs := (EXECUTE IMMEDIATE :stmt USING (n));
 RETURN TABLE(rs);
END;
$$;
```

### Resultado

2\.

## Para recordar

Los parámetros de valor no son nombres de tabla; para nombres utiliza IDENTIFIER.
