---
titulo: Filtros de table calculations
orden: 100
busqueda:
  - filtrar ranking
  - filtro tardío
plantilla: curso
---

## Explicación

Un filtro basado en cálculo de tabla oculta marcas después de calcular la partición.

## Ejemplo [1] · Mostrar último acumulado

1. Vista mensual con RUNNING_SUM
2. crea LAST() y filtra a 0, ambos Table (Down).

### Resultado

Solo marzo, con acumulado 1750.

## Para recordar

Puede conservar datos ocultos en el cálculo.
