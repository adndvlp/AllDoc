---
titulo: transmute y pick
orden: 40
busqueda:
  - transmute
  - pick
  - .keep
plantilla: curso
---

## Explicación

`transmute()` devuelve principalmente las columnas creadas; `pick()` selecciona un conjunto dentro de un verbo.

## Ejemplo [1] · Crear una tabla de ingresos

```r probar
detalle |> transmute(ingreso = cantidad * precio_unitario)
```

No conserva las columnas de origen.

### Resultado

Una columna ingreso con 7 filas: 100,100,100,300,150,50,100.

## Para recordar

`mutate(..., .keep = "none")` permite conservar solo las nuevas columnas y las de agrupación.
