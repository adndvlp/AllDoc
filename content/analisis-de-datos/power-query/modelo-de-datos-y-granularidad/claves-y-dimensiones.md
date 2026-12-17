---
titulo: Claves y dimensiones
orden: 20
busqueda:
  - dimension
  - primary key
  - foreign key
  - surrogate key
plantilla: curso
---

## Explicación

Una dimensión debe tener una clave apropiada para relacionarse con una tabla de hechos. Las claves pueden ser naturales o sustitutas.

## Ejemplo [1] · Validar clave de dimensión

```powerquery
Table.RowCount(Clientes) = List.Count(List.Distinct(List.RemoveNulls(Clientes[cliente])))
```

Coincidir implica que no faltan ni se repiten claves en esta tabla.

### Resultado

true.

## Para recordar

No confundas un índice de posición con una clave estable a través de actualizaciones.
