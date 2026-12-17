---
titulo: Conservar y quitar errores
orden: 20
busqueda:
  - Keep Errors
  - Remove Errors
plantilla: curso
---

## Explicación

`Table.SelectRowsWithErrors` y `Table.RemoveRowsWithErrors` permiten aislar o descartar filas con error.

## Ejemplo [1] · Localizar el importe inválido

```powerquery
let T = Table.TransformColumnTypes(Importacion, {{"importe", type number}}, "es-ES") in Table.SelectRowsWithErrors(T, {"importe"})
```

Se comprueba solo la columna importe.

### Resultado

Una fila: id textual "2", importe Error.

## Para recordar

Aislar primero permite auditar cuántos registros se perderían.
