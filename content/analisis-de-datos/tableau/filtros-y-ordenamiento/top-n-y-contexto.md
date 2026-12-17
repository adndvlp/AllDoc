---
titulo: Top N y filtros de contexto
orden: 50
busqueda:
  - top
  - context
  - ranking
plantilla: curso
---

## Explicación

Top N selecciona los mejores miembros por una medida; un filtro de contexto restringe primero el universo considerado.

## Ejemplo [1] · Producto líder en Norte

1. Filtra Region Norte y Add to Context
2. Producto > Filters > Top > Top 1 by SUM(Ventas).

### Resultado

Teclado 400; sin contexto el top global podría excluirlo.

## Para recordar

Añade Region al contexto para obtener un top dentro de esa región.
