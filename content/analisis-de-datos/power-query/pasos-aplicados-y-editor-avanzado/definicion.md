---
titulo: Pasos aplicados y Editor avanzado
orden: 10
busqueda:
  - Applied Steps
  - pasos
  - editor avanzado
plantilla: curso
---

## Explicación

Cada paso del editor representa una expresión M. Los pasos suelen formar una cadena de transformaciones sobre el resultado anterior.

## Ejemplo [1] · Filtrar y conservar columnas en dos pasos

```powerquery
let
    Filtrado = Table.SelectRows(Pedidos, each [estado] = "completado"),
    Columnas = Table.SelectColumns(Filtrado, {"id","importe"})
in
    Columnas
```

La consulta devuelve el paso indicado en in.

### Resultado

5 filas, ids 101,102,104,105,107 y sus importes.

## Para recordar

Un paso posterior puede depender de nombres y columnas producidos antes.
