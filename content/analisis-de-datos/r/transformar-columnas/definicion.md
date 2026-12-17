---
titulo: Transformar columnas
orden: 10
busqueda:
  - mutate
  - columna calculada
  - transformación
plantilla: curso
---

## Explicación

`mutate()` añade o modifica columnas conservando las filas.

## Ejemplo [1] · Calcular ingreso por línea

```r probar
detalle |> mutate(ingreso = cantidad * precio_unitario) |> pull(ingreso)
```

Cada línea se calcula independientemente.

### Resultado

`c(100, 100, 100, 300, 150, 50, 100)`.

## Para recordar

Puedes reutilizar una columna que acabas de crear en el mismo mutate.
