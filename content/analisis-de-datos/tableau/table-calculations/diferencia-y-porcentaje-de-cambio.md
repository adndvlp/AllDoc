---
titulo: Diferencia y porcentaje de cambio
orden: 50
busqueda:
  - difference
  - percent difference
  - MoM
plantilla: curso
---

## Explicación

Compara el valor actual con otra marca; el cambio porcentual divide por la base de comparación.

## Ejemplo [1] · Calcular variación mensual

1. Vista por Mes venta ascendente
2. fórmula SUM([Ventas])-LOOKUP(SUM([Ventas]),-1)
3. Table (Down).

### Resultado

NULL, -350, +650.

## Para recordar

Una base cero o ausente no tiene crecimiento porcentual definido.
