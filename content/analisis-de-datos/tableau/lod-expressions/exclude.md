---
titulo: EXCLUDE
orden: 40
busqueda:
  - exclude LOD
  - total de referencia
plantilla: curso
---

## Explicación

Quita dimensiones del nivel de detalle de la vista.

## Ejemplo [1] · Total regional junto a categoría

1. Region y Categoria en Rows
2. { EXCLUDE [Categoria] : SUM([Ventas]) } en Text.

### Resultado

700 en las dos categorías de Norte y 1050 en las de Sur.

## Para recordar

El resultado puede repetirse entre las marcas más detalladas.
