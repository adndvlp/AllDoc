---
titulo: Eliminar columnas
orden: 20
busqueda:
  - Remove Columns
  - quitar columnas
plantilla: curso
---

## Explicación

`Table.RemoveColumns` descarta los campos indicados.

## Ejemplo [1] · Quitar el canal

```powerquery
Table.RemoveColumns(Pedidos, {"canal"})
```

Elimina una columna sin filtrar pedidos.

### Resultado

7 filas, 5 columnas, sin canal.

## Para recordar

Conserva los demás campos y las filas.
