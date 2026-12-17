---
titulo: RANK, DENSE_RANK y ROW_NUMBER
orden: 190
busqueda:
  - ranking
  - empate
  - top N
  - qualify
plantilla: curso
---

## Explicación

RANK comparte puestos y deja saltos; DENSE_RANK comparte puestos sin saltos; ROW_NUMBER asigna un número distinto por fila.

## Ejemplo [1] · Comparar rankings con empate

```sql
SELECT order_id, amount, RANK() OVER(ORDER BY amount DESC) AS r,
 DENSE_RANK() OVER(ORDER BY amount DESC) AS d,
 ROW_NUMBER() OVER(ORDER BY amount DESC,order_id) AS n
FROM orders ORDER BY n;
```

Los rankings usan solo amount para conservar empates; ROW_NUMBER añade order_id como desempate.

### Resultado

104 (300): r=1,d=1,n=1; 102 (200): r=2,d=2,n=2; 105 (150): r=3,d=3,n=3; 106 (150): r=3,d=3,n=4; 101,107,108 (100): r=5,d=4,n=5,6,7; 103 (70): r=8,d=5,n=8.

## Para recordar

No añadas un desempate a RANK si quieres conservar empates de importe.
