---
titulo: CTE recursivo y CONNECT BY
orden: 50
busqueda:
  - CTE recursivo y CONNECT BY
  - generar tres niveles
plantilla: curso
---

## Explicación

Un CTE recursivo usa un término inicial y otro que consume la iteración anterior; CONNECT BY permite recorrer jerarquías.

## Ejemplo [1] · Generar tres niveles

```sql
WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<3) SELECT i FROM n ORDER BY i;
```

### Resultado

1,2,3.

## Para recordar

Define una condición de parada y protege contra ciclos.
