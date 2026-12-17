---
titulo: CALCULATE
orden: 60
busqueda:
  - calculate
  - filter context
plantilla: curso
---

## Explicación

Evalúa una expresión en un contexto de filtros modificado.

## Ejemplo [1] · Ventas completadas

```dax
Ventas := CALCULATE([ImporteTotal], tSales[status] = "completed")
```

Un filtro nuevo sobre la misma columna puede reemplazar el existente. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

1200 sin otros filtros.

## Para recordar

Un filtro nuevo sobre la misma columna puede reemplazar el existente.
