---
titulo: Concatenación agregada
orden: 50
busqueda:
  - GROUP_CONCAT
  - unir lista de textos
plantilla: curso
---

## Explicación

`Text.Combine` une una lista de textos y omite null.

## Ejemplo [1] · Listar países conocidos

```powerquery
Text.Combine(List.Sort(List.Distinct(List.RemoveNulls(Clientes[pais]))), ", ")
```

Se excluyen null y se deduplican países.

### Resultado

"España, México" con orden ascendente habitual.

## Para recordar

Ordena y quita duplicados si necesitas una salida estable.
