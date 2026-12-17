---
titulo: Lenguaje M
orden: 10
busqueda:
  - lenguaje M
  - advanced editor
  - let in
plantilla: curso
---

## Explicación

M expresa los pasos de Power Query mediante valores, funciones y expresiones `let…in`. Se evalúa durante preparación y actualización.

## Ejemplo [1] · Filtrar desde M

```powerquery
let
    Fuente = Pedidos,
    Filtrado = Table.SelectRows(Fuente, each [Estado] = "completed")
in
    Filtrado
```

### Resultado

Siete filas en una consulta en blanco distinta de Pedidos.

## Para recordar

M prepara datos; DAX calcula sobre el modelo.
