---
titulo: Agregación y GROUP BY
orden: 10
busqueda:
  - Agregación y GROUP BY
  - Definición
  - calcular ventas por cliente
plantilla: curso
---

## Explicación

Una agregación reduce varias filas a un valor; GROUP BY define grupos sobre los que se calcula.

## Ejemplo [1] · Calcular ventas por cliente

```sql
SELECT CUSTOMER_ID,SUM(AMOUNT) AS TOTAL FROM ORDERS WHERE STATUS='completed' GROUP BY CUSTOMER_ID ORDER BY CUSTOMER_ID;
```

### Resultado

1:300, 2:300, 3:300, 4:400.

## Para recordar

Sin GROUP BY, el conjunto filtrado es un grupo global.
