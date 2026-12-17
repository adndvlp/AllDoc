---
titulo: Data frames y tibbles
orden: 10
busqueda:
  - data.frame
  - tibble
  - tabla
plantilla: curso
---

## Explicación

Un data frame es una tabla de columnas con igual número de filas; un tibble es una variante con impresión y reglas de selección más consistentes.

## Ejemplo [1] · Crear una tabla pequeña

```r probar
data.frame(id = 1:2, monto = c(100, 200))
```

Cada argumento nombrado crea una columna.

### Resultado

Columnas id y monto; filas `(1,100)`, `(2,200)`.

## Para recordar

Cada columna puede tener su propio tipo.
