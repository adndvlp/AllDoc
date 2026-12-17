---
titulo: SUM, AVG, MIN y MAX
orden: 30
busqueda:
  - SUM, AVG, MIN y MAX
  - resumir compras completadas
plantilla: curso
---

## Explicación

Suman, promedian y encuentran extremos, ignorando NULL.

## Ejemplo [1] · Resumir compras completadas

```sql
SELECT SUM(AMOUNT), ROUND(AVG(AMOUNT),2), MIN(AMOUNT), MAX(AMOUNT) FROM ORDERS WHERE STATUS='completed';
```

### Resultado

1300, 216.67, 100, 400.

## Para recordar

AVG divide entre los valores no nulos, no necesariamente COUNT(*).
