---
titulo: Mezcla de agregados
orden: 40
busqueda:
  - cannot mix aggregate and non-aggregate
  - error AGG
plantilla: curso
---

## Explicación

Tableau rechaza expresiones que mezclan componentes agregados y no agregados en el mismo nivel cuando no son compatibles.

## Ejemplo [1] · Corregir un margen

1. Intenta SUM([Ventas])/[Costo]
2. después reemplaza por SUM([Ventas])/SUM([Costo]).

### Resultado

Primera fórmula inválida; segunda ≈1.5766 sin filtros.

## Para recordar

Agrega ambos lados o trabaja por fila.
