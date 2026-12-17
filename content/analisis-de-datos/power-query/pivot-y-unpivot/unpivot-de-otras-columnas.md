---
titulo: Unpivot de otras columnas
orden: 20
busqueda:
  - Unpivot Other Columns
  - meses nuevos
plantilla: curso
---

## Explicación

`Table.UnpivotOtherColumns` mantiene las claves indicadas y transforma las demás columnas en atributo y valor.

## Ejemplo [1] · Conservar categoría y transformar meses

```powerquery
Table.UnpivotOtherColumns(Presupuesto, {"categoria"}, "mes", "presupuesto")
```

Se conserva categoría y se transforman todas las otras columnas.

### Resultado

Las mismas cuatro filas del ejemplo anterior; un nuevo mes sería incluido automáticamente.

## Para recordar

Útil para archivos donde aparecen meses nuevos, siempre que las demás columnas sean métricas comparables.
