---
titulo: CTE recursivo
orden: 160
busqueda:
  - WITH RECURSIVE
  - recursión
  - jerarquías
plantilla: curso
---

## Explicación

Un CTE recursivo repite un paso hasta cumplir una condición de terminación. Sirve para jerarquías o secuencias acotadas.

## Ejemplo [1] · Generar tres niveles

```sql
WITH RECURSIVE niveles(n) AS (
 SELECT 1 UNION ALL SELECT n+1 FROM niveles WHERE n<3
) SELECT n FROM niveles ORDER BY n;
```

### Resultado

1, 2, 3.

## Para recordar

Define una condición de parada.

## Nota

Requiere Databricks SQL o Runtime compatible con CTE recursivos (17.0+ en Runtime; verifica restricciones).
