---
titulo: CASE e IFF
orden: 40
busqueda:
  - CASE e IFF
  - clasificar pedidos
plantilla: curso
---

## Explicación

CASE elige entre varias condiciones; IFF(condición, valor_si_true, otro) resuelve dos ramas.

## Ejemplo [1] · Clasificar pedidos

```sql
SELECT ORDER_ID, CASE WHEN AMOUNT>=300 THEN 'High' WHEN AMOUNT>=100 THEN 'Medium' ELSE 'Low' END AS SEGMENT, IFF(STATUS='completed',1,0) AS VALID FROM ORDERS WHERE ORDER_ID IN (103,108) ORDER BY ORDER_ID;
```

### Resultado

103:High,1; 108:Low,0.

## Para recordar

CASE evalúa condiciones en orden y devuelve la primera coincidente.
