---
titulo: ORDER BY, LIMIT y OFFSET
orden: 70
busqueda:
  - ORDER BY, LIMIT y OFFSET
  - recuperar el segundo y tercer mayor pedido
plantilla: curso
---

## Explicación

ORDER BY ordena el resultado; LIMIT limita filas y OFFSET omite las primeras.

## Ejemplo [1] · Recuperar el segundo y tercer mayor pedido

```sql
SELECT ORDER_ID, AMOUNT FROM ORDERS ORDER BY AMOUNT DESC, ORDER_ID LIMIT 2 OFFSET 1;
```

### Resultado

103:300 y 102:200.

## Para recordar

Añade un desempate estable para paginar.
