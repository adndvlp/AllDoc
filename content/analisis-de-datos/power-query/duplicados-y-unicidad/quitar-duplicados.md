---
titulo: Quitar duplicados
orden: 20
busqueda:
  - Remove Duplicates
  - Table.Distinct
plantilla: curso
---

## Explicación

`Table.Distinct` conserva una fila por combinación de valores de las columnas seleccionadas.

## Ejemplo [1] · Obtener combinaciones cliente y estado

```powerquery
Table.Distinct(Table.SelectColumns(Pedidos, {"cliente","estado"}))
```

Se deduplica la combinación completa.

### Resultado

5 filas: (1,completado), (2,cancelado), (2,completado), (3,completado), (3,pendiente).

## Para recordar

No garantiza por sí sola cuál de las filas equivalentes conservará.
