---
titulo: Expandir List
orden: 30
busqueda:
  - Expand to New Rows
  - expandir lista
plantilla: curso
---

## Explicación

`Table.ExpandListColumn` produce una fila por elemento de cada lista.

## Ejemplo [1] · Expandir etiquetas

```powerquery
Table.ExpandListColumn(#table({"id","etiquetas"},{{1,{"A","B"}},{2,{"C"}}}),"etiquetas")
```

Una lista de dos elementos crea dos registros.

### Resultado

(1,A),(1,B),(2,C).

## Para recordar

Los campos de la fila original se repiten por cada elemento.
