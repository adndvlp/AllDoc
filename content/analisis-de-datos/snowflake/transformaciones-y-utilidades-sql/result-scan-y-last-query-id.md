---
titulo: RESULT_SCAN y LAST_QUERY_ID
orden: 50
busqueda:
  - RESULT_SCAN y LAST_QUERY_ID
  - filtrar salida previa
plantilla: curso
---

## Explicación

RESULT_SCAN permite consultar un resultado previo autorizado, normalmente hasta 24 horas después.

## Ejemplo [1] · Filtrar salida previa

```sql
SELECT ORDER_ID,AMOUNT FROM ORDERS;
SELECT * FROM TABLE(RESULT_SCAN(LAST_QUERY_ID())) WHERE AMOUNT>300;
```

### Resultado

107,400.

## Para recordar

Ejecuta las dos sentencias consecutivamente; el orden original no se garantiza.
