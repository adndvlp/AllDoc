---
titulo: MATCH_RECOGNIZE
orden: 60
busqueda:
  - MATCH_RECOGNIZE
  - encontrar finalización seguida de cancelación
plantilla: curso
---

## Explicación

Busca patrones de secuencias de filas con PARTITION BY, ORDER BY, PATTERN y DEFINE.

## Ejemplo [1] · Encontrar finalización seguida de cancelación

```sql
SELECT * FROM ORDERS MATCH_RECOGNIZE (PARTITION BY CUSTOMER_ID ORDER BY ORDER_DATE,ORDER_ID MEASURES FIRST(A.ORDER_ID) AS START_ID, LAST(B.ORDER_ID) AS END_ID ONE ROW PER MATCH PATTERN (A B) DEFINE A AS STATUS='completed', B AS STATUS='cancelled');
```

### Resultado

Cliente 2, START_ID=103, END_ID=104.

## Para recordar

Es para secuencias, no expresiones regulares de texto.
