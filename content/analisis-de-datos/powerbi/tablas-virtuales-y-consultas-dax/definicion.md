---
titulo: Tablas virtuales y consultas DAX
orden: 10
busqueda:
  - virtual table
  - evaluate
  - dax query view
plantilla: curso
---

## Explicación

Una expresión tabular puede ser entrada de otra función o una tabla calculada. DAX Query View permite ejecutar consultas con EVALUATE.

## Ejemplo [1] · Consultar valores de categoría

```dax
EVALUATE
SUMMARIZECOLUMNS(Productos[Categoria], "Ventas", [Ventas])
ORDER BY [Ventas] DESC
```

### Resultado

Tecnologia 650; Muebles 450.

## Para recordar

Una medida necesita resultado escalar, no tabla.

## Nota

Ejecuta en vista Consulta DAX, no como medida.
