---
titulo: Diferencias e intervalos
orden: 40
busqueda:
  - DATEDIFF
  - difftime
  - interval
plantilla: curso
---

## Explicación

Restar fechas o usar `difftime()` mide tiempo; lubridate distingue duraciones, periodos e intervalos.

## Ejemplo [1] · Calcular días transcurridos

```r probar
as.numeric(difftime(as.Date("2026-03-10"), as.Date("2026-03-01"), units = "days"))
```

Se fija la unidad días.

### Resultado

`9`.

## Para recordar

Declara las unidades del resultado.
