---
titulo: Top N frente a dimensión
orden: 20
busqueda:
  - top N dentro de región
  - context
plantilla: curso
---

## Explicación

Top N y filtros ordinarios de dimensión no forman automáticamente un ranking condicionado uno por otro.

## Ejemplo [1] · Producto líder de Norte

1. Aplica Top 1 global de Producto y Region Norte
2. luego añade Region a contexto.

### Resultado

Sin contexto puede quedar vacío (Silla es líder global); con contexto aparece Teclado.

## Para recordar

Usa contexto para definir el universo del Top.
