---
titulo: FIXED
orden: 20
busqueda:
  - fixed LOD
  - total por cliente
plantilla: curso
---

## Explicación

Calcula al nivel de las dimensiones declaradas, sin depender de las dimensiones de la vista.

## Ejemplo [1] · Total de toda la fuente

1. Fórmula { FIXED : SUM([Ventas]) }
2. Region en Rows y MIN del campo en Text.

### Resultado

1750 en cada región.

## Para recordar

Los filtros de dimensión normales no modifican FIXED; contexto sí.
