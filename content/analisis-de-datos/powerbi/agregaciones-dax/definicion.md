---
titulo: Agregaciones DAX
orden: 10
busqueda:
  - SUM
  - AVERAGE
  - COUNT
  - agregaciones
plantilla: curso
---

## Explicación

Las agregaciones condensan un conjunto de filas en un valor que responde al contexto de filtro.

## Ejemplo [1] · Sumar cantidades

```dax
Unidades = SUM(Pedidos[Cantidad])
```

### Resultado

12 unidades incluyendo cancelados; 11 si filtras completed.

## Para recordar

El mismo cálculo cambia según los filtros.
