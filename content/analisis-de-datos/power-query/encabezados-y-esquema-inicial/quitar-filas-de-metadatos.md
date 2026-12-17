---
titulo: Quitar filas de metadatos
orden: 30
busqueda:
  - Table.Skip
  - Remove Top Rows
plantilla: curso
---

## Explicación

Algunos archivos empiezan con títulos o comentarios antes de los datos reales.

## Ejemplo [1] · Quitar la portada de un reporte

```powerquery
let T = #table({"A","B"}, {{"Reporte",null},{"id","importe"},{1,100}}) in Table.PromoteHeaders(Table.Skip(T,1))
```

Se elimina la fila de portada antes de promover.

### Resultado

id e importe, una fila (1,100).

## Para recordar

Quita las filas iniciales antes de promover encabezados.
