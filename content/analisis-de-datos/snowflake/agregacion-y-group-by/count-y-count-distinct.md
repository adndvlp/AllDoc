---
titulo: COUNT y COUNT DISTINCT
orden: 20
busqueda:
  - COUNT y COUNT DISTINCT
  - comparar tres conteos
plantilla: curso
---

## Explicación

COUNT(*) cuenta filas, COUNT(columna) cuenta valores no nulos y COUNT(DISTINCT columna) cuenta distintos no nulos.

## Ejemplo [1] · Comparar tres conteos

```sql
SELECT COUNT(*), COUNT(COUPON), COUNT(DISTINCT CUSTOMER_ID) FROM ORDERS;
```

### Resultado

8, 2, 4.

## Para recordar

Los NULL no cuentan en COUNT(columna).
