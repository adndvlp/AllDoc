---
titulo: Listas, registros y tablas
orden: 30
busqueda:
  - list record table
  - "#table"
plantilla: curso
---

## Explicación

M usa listas `{}`, registros `[]` y tablas de filas y columnas.

## Ejemplo [1] · Construir tabla pequeña

```powerquery
Table.FromRecords({[Id=1, Importe=100], [Id=2, Importe=200]})
```

### Resultado

Tabla de dos filas, Id e Importe.

## Para recordar

Una lista no tiene nombres de campo; un registro sí.
