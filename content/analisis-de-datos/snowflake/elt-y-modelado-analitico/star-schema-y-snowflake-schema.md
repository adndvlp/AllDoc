---
titulo: Star Schema y Snowflake Schema
orden: 30
busqueda:
  - Star Schema y Snowflake Schema
  - diseñar dimensiones de productos
plantilla: curso
---

## Explicación

El esquema estrella conecta hechos con dimensiones relativamente desnormalizadas; snowflake schema normaliza dimensiones en tablas adicionales.

## Ejemplo [1] · Diseñar dimensiones de productos

1. Estrella: FACT_ORDER_ITEMS → DIM_PRODUCT con categoría incorporada.
2. Snowflake schema: FACT_ORDER_ITEMS → DIM_PRODUCT → DIM_CATEGORY.
3. Compara los joins necesarios para ventas por categoría.

### Resultado

Misma métrica con uno o dos joins de dimensiones, respectivamente.

## Para recordar

El modelo snowflake no es lo mismo que la plataforma Snowflake.
