---
titulo: Filas vacías
orden: 40
busqueda:
  - Remove Blank Rows
  - filas en blanco
plantilla: curso
---

## Explicación

Una fila completamente vacía no contiene datos útiles; un null aislado no convierte toda la fila en vacía.

## Ejemplo [1] · Eliminar filas totalmente vacías

```powerquery
let T = #table({"a","b"}, {{null,""},{1,null},{null,null}}) in Table.SelectRows(T, each List.NonNullCount(List.RemoveMatchingItems(Record.FieldValues(_), {""})) > 0)
```

Se eliminan filas cuyos campos son todos null o texto vacío.

### Resultado

Una fila (1,null).

## Para recordar

Comprueba todos los campos relevantes.
