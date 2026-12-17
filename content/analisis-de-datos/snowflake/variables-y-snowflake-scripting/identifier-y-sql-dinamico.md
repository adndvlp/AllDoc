---
titulo: IDENTIFIER y SQL dinámico
orden: 20
busqueda:
  - IDENTIFIER y SQL dinámico
  - consultar una tabla elegida
plantilla: curso
---

## Explicación

IDENTIFIER interpreta una variable como nombre de objeto; EXECUTE IMMEDIATE ejecuta una sentencia construida o almacenada.

## Ejemplo [1] · Consultar una tabla elegida

```sql
SET T='ORDERS';
SELECT COUNT(*) FROM IDENTIFIER($T);
UNSET T;
```

### Resultado

8\.

## Para recordar

Parametriza valores y limita identificadores permitidos; no concatenes entrada sin validar.
