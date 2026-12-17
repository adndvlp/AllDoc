---
titulo: Query Folding y rendimiento
orden: 10
busqueda:
  - query folding
  - plegado
  - pushdown
plantilla: curso
---

## Explicación

Query Folding permite que el motor delegue transformaciones al origen cuando el conector y la operación lo admiten.

## Ejemplo [1] · Comprobar si un filtro se delega a SQL

1. Conecta a una tabla SQL Server autorizada con columnas id e importe
2. Aplica un filtro importe >= 100
3. En el paso de filtro revisa Ver consulta nativa si está disponible

La posibilidad de delegar depende del conector y la expresión concreta.

### Resultado

Si se pliega y el comando está disponible, se observa una consulta equivalente con el filtro en el origen.

## Para recordar

El mismo código puede plegarse con un origen y no con otro.

## Nota

Las tablas literales #table no tienen servidor al que delegar; que Ver consulta nativa esté deshabilitado no demuestra por sí solo ausencia de plegado.
