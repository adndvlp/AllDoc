---
titulo: Filtros antes y después
orden: 40
busqueda:
  - WHERE HAVING
  - filtro de grupo
plantilla: curso
---

## Explicación

Filtrar antes de agrupar cambia las filas que entran; filtrar después cambia qué grupos aparecen.

## Ejemplo [1] · Buscar clientes con más de 200 en completados

```powerquery
let F = Table.SelectRows(Pedidos, each [estado] = "completado"), G = Table.Group(F, {"cliente"}, {{"total", each List.Sum([importe]), type number}}) in Table.SelectRows(G, each [total] > 200)
```

Se filtran estados antes y totales después.

### Resultado

Una fila (1,600).

## Para recordar

El orden de las operaciones cambia el significado.
