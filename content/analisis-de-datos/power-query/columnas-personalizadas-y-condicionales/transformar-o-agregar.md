---
titulo: Transformar o agregar
orden: 40
busqueda:
  - Transform vs Add Column
  - TransformColumns
plantilla: curso
---

## Explicación

`Table.TransformColumns` modifica valores de columnas existentes; `Table.AddColumn` crea otra columna.

## Ejemplo [1] · Redondear una columna existente

```powerquery
Table.TransformColumns(#table({"importe"}, {{10.125},{12.126}}), {{"importe", each Number.Round(_,2), type number}})
```

El campo importe se sustituye, no se duplica.

### Resultado

Importes 10.12 y 12.13 (redondeo al par por defecto).

## Para recordar

Transformar una columna recibe su valor; agregar una columna recibe la fila.
