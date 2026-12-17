---
titulo: ISFILTERED e ISINSCOPE
orden: 60
busqueda:
  - isfiltered
  - isinscope
  - matrix hierarchy
plantilla: curso
---

## Explicación

ISFILTERED detecta filtro directo; ISINSCOPE detecta si una columna es un nivel de agrupación activo en una jerarquía visual.

## Ejemplo [1] · Detectar detalle de matriz

```dax
Nivel = IF(ISINSCOPE(Productos[Producto]), "Producto", "Categoría o total")
```

### Resultado

Matriz Categoria > Producto: filas de producto muestran Producto; subtotales muestran Categoría o total.

## Para recordar

Un filtro y un nivel de agrupación son cosas distintas.
