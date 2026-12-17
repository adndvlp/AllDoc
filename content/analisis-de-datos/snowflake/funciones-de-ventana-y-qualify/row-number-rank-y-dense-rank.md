---
titulo: ROW_NUMBER, RANK y DENSE_RANK
orden: 30
busqueda:
  - ROW_NUMBER, RANK y DENSE_RANK
  - comparar puestos de gasto
plantilla: curso
---

## Explicación

ROW_NUMBER da posiciones únicas; RANK comparte puestos con saltos; DENSE_RANK comparte puestos sin saltos.

## Ejemplo [1] · Comparar puestos de gasto

```sql
WITH s AS (SELECT CUSTOMER_ID,SUM(AMOUNT) AS TOTAL FROM ORDERS WHERE STATUS='completed' GROUP BY 1) SELECT CUSTOMER_ID,RANK() OVER(ORDER BY TOTAL DESC) AS R,DENSE_RANK() OVER(ORDER BY TOTAL DESC) AS DR,ROW_NUMBER() OVER(ORDER BY TOTAL DESC,CUSTOMER_ID) AS RN FROM s ORDER BY RN;
```

### Resultado

4:1,1,1; 1:2,2,2; 2:2,2,3; 3:2,2,4.

## Para recordar

Para ROW_NUMBER añade desempate; para preservar empates en RANK no lo añadas al orden de la ventana.
