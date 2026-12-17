---
titulo: Renombrar columnas
orden: 30
busqueda:
  - Rename
  - renombrar encabezado
plantilla: curso
---

## Explicación

`Table.RenameColumns` cambia nombres sin cambiar valores.

## Ejemplo [1] · Renombrar importe a ventas

```powerquery
Table.RenameColumns(Pedidos, {{"importe", "ventas"}})
```

La lista interna contiene el par anterior/nuevo.

### Resultado

7 filas; ventas sustituye a importe.

## Para recordar

Se indica el nombre anterior y el nuevo.
