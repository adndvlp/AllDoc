---
titulo: LOD y filtros
orden: 50
busqueda:
  - context
  - fixed filter
  - porcentaje
plantilla: curso
---

## Explicación

FIXED se evalúa después de filtros de fuente/contexto y antes de filtros ordinarios de dimensión; INCLUDE y EXCLUDE después de estos últimos.

## Ejemplo [1] · Comparar denominador

1. Crea SUM([Ventas])/MIN({ FIXED : SUM([Ventas]) })
2. Region en Rows, filtra Norte
3. luego añade filtro al contexto.

### Resultado

Sin contexto 40%; con contexto 100%.

## Para recordar

Decide si el denominador debe cambiar con el filtro.
