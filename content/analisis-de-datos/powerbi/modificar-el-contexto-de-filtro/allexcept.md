---
titulo: ALLEXCEPT
orden: 30
busqueda:
  - allexcept
  - conservar filtro
plantilla: curso
---

## Explicación

Quita filtros de una tabla excepto los aplicados a columnas especificadas.

## Ejemplo [1] · Conservar país al quitar cliente

```dax
Ventas país = CALCULATE([Ventas], ALLEXCEPT(Clientes, Clientes[Pais]))
```

### Resultado

En matriz Pais > Nombre, fila Mexico/Ana: 820, si Pais está filtrado explícitamente.

## Para recordar

Especifica qué columna conserva el contexto.
