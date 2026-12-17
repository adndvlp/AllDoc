---
titulo: TREATAS
orden: 60
busqueda:
  - treatas
  - virtual relationship
plantilla: curso
---

## Explicación

Aplica valores de una expresión de tabla como filtros a columnas de otra tabla, incluso sin relación física.

## Ejemplo [1] · Aplicar filtro virtual de productos

```dax
Ventas productos 1 y 3 = CALCULATE([Ventas], TREATAS({1,3}, Productos[ProductoID]))
```

### Resultado

670 sin filtros adicionales.

## Para recordar

El orden y cantidad de columnas deben coincidir.
