---
titulo: Anexar varias tablas
orden: 30
busqueda:
  - append tres tablas
  - concatenar filas
plantilla: curso
---

## Explicación

`Table.Combine` acepta una lista de tablas, no solo dos.

## Ejemplo [1] · Anexar tres lotes de registros

```powerquery
Table.Combine({#table({"id"},{{1}}),#table({"id"},{{2}}),#table({"id"},{{2}})})
```

Se mantienen los registros repetidos.

### Resultado

3 filas con ids 1,2,2.

## Para recordar

No elimina duplicados automáticamente.
