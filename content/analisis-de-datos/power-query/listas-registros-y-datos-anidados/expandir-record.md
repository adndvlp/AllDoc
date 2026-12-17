---
titulo: Expandir Record
orden: 20
busqueda:
  - Expand Record
  - expandir registro
plantilla: curso
---

## Explicación

`Table.ExpandRecordColumn` extrae campos de registros en columnas.

## Ejemplo [1] · Extraer ciudad y país de un registro

```powerquery
let T = #table({"id","ubicacion"}, {{1,[ciudad="CDMX",pais="México"]}}) in Table.ExpandRecordColumn(T,"ubicacion",{"ciudad","pais"})
```

La columna de registro se sustituye por dos campos.

### Resultado

Una fila (1,CDMX,México).

## Para recordar

Especifica nombres de salida para evitar conflictos.
