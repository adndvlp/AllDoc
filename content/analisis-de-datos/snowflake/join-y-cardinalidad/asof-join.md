---
titulo: ASOF JOIN
orden: 80
busqueda:
  - ASOF JOIN
  - encontrar el tipo de cambio anterior
plantilla: curso
---

## Explicación

Busca la fila temporal más cercana de la derecha que satisface la dirección definida en MATCH_CONDITION.

## Ejemplo [1] · Encontrar el tipo de cambio anterior

```sql
WITH t AS (SELECT 1 AS ID,'2026-02-03'::DATE AS D,'USD' AS CCY), r AS (SELECT 'USD' AS CCY,'2026-02-01'::DATE AS D,17 AS RATE UNION ALL SELECT 'USD','2026-02-04'::DATE,18) SELECT t.ID,r.RATE FROM t ASOF JOIN r MATCH_CONDITION(t.D>=r.D) ON t.CCY=r.CCY;
```

### Resultado

1, 17.

## Para recordar

ON agrupa por claves de igualdad; evita empates en timestamps derechos si necesitas determinismo.
