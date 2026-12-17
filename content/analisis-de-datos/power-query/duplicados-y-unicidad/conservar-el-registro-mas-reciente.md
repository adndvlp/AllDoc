---
titulo: Conservar el registro más reciente
orden: 40
busqueda:
  - deduplicar por fecha
  - último registro
plantilla: curso
---

## Explicación

Para elegir un duplicado concreto, define un criterio explícito y selecciona una fila dentro de cada grupo.

## Ejemplo [1] · Elegir el lead más reciente de cada correo

```powerquery
let T = Table.TransformColumns(Leads, {{"correo", each Text.Lower(Text.Trim(_)), type nullable text}}), V = Table.SelectRows(T, each [correo] <> null and [correo] <> ""), G = Table.Group(V, {"correo"}, {{"ultimo", each Table.Max(_, "fecha"), type record}}) in Table.ExpandRecordColumn(G, "ultimo", {"id","origen","fecha"})
```

Cada grupo selecciona su registro de fecha máxima; aquí no hay empates por correo.

### Resultado

2 filas, ids 2 y 4; ambos origen Web.

## Para recordar

No supongas que ordenar y quitar duplicados siempre conserva la primera fila.
