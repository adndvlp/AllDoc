---
titulo: Detectar duplicados
orden: 30
busqueda:
  - contar duplicados
  - Keep Duplicates
  - Group By
plantilla: curso
---

## Explicación

Agrupar por clave y contar permite localizar valores repetidos sin borrar información.

## Ejemplo [1] · Encontrar correos repetidos

```powerquery
let T = Table.TransformColumns(Leads, {{"correo", each Text.Lower(Text.Trim(_)), type nullable text}}), V = Table.SelectRows(T, each [correo] <> null and [correo] <> ""), G = Table.Group(V, {"correo"}, {{"veces", each Table.RowCount(_), Int64.Type}}) in Table.SelectRows(G, each [veces] > 1)
```

Se cuenta cada correo limpio antes de filtrar.

### Resultado

ana@ejemplo.com=2; luis@ejemplo.com=2.

## Para recordar

Normaliza claves y excluye ausencias si no son identidades válidas.
