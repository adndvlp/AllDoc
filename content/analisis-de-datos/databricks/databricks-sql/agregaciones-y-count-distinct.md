---
titulo: Agregaciones y COUNT DISTINCT
orden: 90
busqueda:
  - count
  - sum
  - avg
  - min
  - max
  - count distinct
plantilla: curso
---

## Explicación

COUNT(*) cuenta filas; COUNT(columna) excluye NULL; COUNT(DISTINCT columna) cuenta valores diferentes no nulos. SUM, AVG, MIN y MAX calculan métricas.

## Ejemplo [1] · Resumir pedidos

```sql
SELECT COUNT(*) AS n, COUNT(coupon_code) AS con_cupon,
 COUNT(DISTINCT customer_id) AS clientes, SUM(amount) AS total,
 AVG(amount) AS promedio, MIN(amount) AS minimo, MAX(amount) AS maximo FROM orders;
```

### Resultado

n=8, con_cupon=3, clientes=4, total=1170.00, promedio=146.25, minimo=70.00, maximo=300.00.

## Para recordar

COUNT(*) y COUNT(coupon_code) no cuentan lo mismo.
