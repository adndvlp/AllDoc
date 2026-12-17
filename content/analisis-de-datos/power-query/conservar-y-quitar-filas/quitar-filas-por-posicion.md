---
titulo: Quitar filas por posición
orden: 30
busqueda:
  - offset
  - quitar primeras y últimas
plantilla: curso
---

## Explicación

`Table.Skip` omite filas iniciales y `Table.RemoveLastN` elimina filas finales.

## Ejemplo [1] · Omitir los dos primeros pedidos

```powerquery
Table.Skip(Table.Sort(Pedidos, {{"id", Order.Ascending}}), 2)
```

Se omiten ids 101 y 102.

### Resultado

5 filas, ids 103 a 107.

## Para recordar

No confundas quitar una posición con eliminar un registro del origen.
