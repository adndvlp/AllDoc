---
titulo: Duplicar columna
orden: 40
busqueda:
  - Duplicate Column
  - copiar columna
plantilla: curso
---

## Explicación

`Table.DuplicateColumn` crea una copia para conservar el original.

## Ejemplo [1] · Copiar los correos originales

```powerquery
Table.DuplicateColumn(Leads, "correo", "correo_original")
```

La copia contiene también null y texto vacío.

### Resultado

6 filas; correo y correo_original iguales en cada fila.

## Para recordar

Útil antes de limpiar un campo cuyo valor original necesitas conservar.
