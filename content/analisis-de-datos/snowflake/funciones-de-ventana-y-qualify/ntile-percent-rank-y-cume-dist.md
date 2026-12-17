---
titulo: NTILE, PERCENT_RANK y CUME_DIST
orden: 70
busqueda:
  - NTILE, PERCENT_RANK y CUME_DIST
  - comparar posiciones relativas
plantilla: curso
---

## Explicación

NTILE divide filas en cubetas; PERCENT_RANK mide posición relativa y CUME_DIST proporción acumulada de filas.

## Ejemplo [1] · Comparar posiciones relativas

```sql
SELECT x,NTILE(2) OVER(ORDER BY x) AS B,PERCENT_RANK() OVER(ORDER BY x) AS PR,CUME_DIST() OVER(ORDER BY x) AS CD FROM (SELECT COLUMN1 AS x FROM VALUES(10),(20),(30),(40)) ORDER BY x;
```

### Resultado

Cubetas 1,1,2,2; PR 0,1/3,2/3,1; CD .25,.5,.75,1.

## Para recordar

NTILE puede separar empates; CUME_DIST incluye todos los empates.
