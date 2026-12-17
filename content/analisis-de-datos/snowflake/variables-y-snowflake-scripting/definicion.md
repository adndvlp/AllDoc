---
titulo: Variables y Snowflake Scripting
orden: 10
busqueda:
  - Variables y Snowflake Scripting
  - Definición
  - reutilizar un umbral
plantilla: curso
---

## Explicación

Las variables permiten reutilizar valores y Snowflake Scripting añade bloques procedimentales al SQL.

## Ejemplo [1] · Reutilizar un umbral

```sql
SET MIN_AMOUNT=200;
SELECT COUNT(*) FROM ORDERS WHERE AMOUNT>=$MIN_AMOUNT;
UNSET MIN_AMOUNT;
```

### Resultado

4\.

## Para recordar

Distingue variable de sesión ($nombre), variable local y parámetros bind.
