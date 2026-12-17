---
titulo: SELECT y filtros
orden: 10
busqueda:
  - SELECT y filtros
  - Definición
  - mostrar compras completadas
plantilla: curso
---

## Explicación

SELECT elige columnas o expresiones; FROM indica la fuente, WHERE filtra filas.

## Ejemplo [1] · Mostrar compras completadas

```sql
SELECT ORDER_ID, AMOUNT FROM ORDERS WHERE STATUS='completed' ORDER BY ORDER_ID;
```

### Resultado

101:100, 102:200, 103:300, 105:200, 106:100, 107:400.

## Para recordar

WHERE ocurre lógicamente antes de SELECT.
