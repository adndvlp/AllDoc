---
titulo: Combinar columnas
orden: 30
busqueda:
  - Merge Columns
  - unir columnas
plantilla: curso
---

## Explicación

`Table.CombineColumns` sustituye las columnas elegidas por una nueva cadena.

## Ejemplo [1] · Unir nombre y país

```powerquery
Table.CombineColumns(Table.SelectRows(Clientes, each [pais] <> null), {"nombre","pais"}, Combiner.CombineTextByDelimiter(" - ", QuoteStyle.None), "etiqueta")
```

Las dos columnas originales se sustituyen por etiqueta.

### Resultado

3 filas; Ana - México, Luis - México, Marta - España; cliente y alta se conservan.

## Para recordar

Si quieres conservar las columnas originales, agrega una personalizada en vez de combinar.
