---
titulo: Dividir en filas
orden: 40
busqueda:
  - split into rows
  - expand list
  - separar etiquetas
plantilla: curso
---

## Explicación

Separar una lista de elementos en filas aumenta la granularidad.

## Ejemplo [1] · Separar canales de una campaña

```powerquery
let T = #table({"campana","canales"}, {{"A","Web,Tienda"}}), L = Table.TransformColumns(T, {{"canales", each Text.Split(_, ","), type list}}) in Table.ExpandListColumn(L, "canales")
```

La división crea una lista y la expansión crea una fila por elemento.

### Resultado

(A,Web) y (A,Tienda).

## Para recordar

Una fila puede convertirse en varias; revisa conteos y totales.
