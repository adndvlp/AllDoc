---
titulo: Año, mes, trimestre y día
orden: 20
busqueda:
  - YEAR MONTH QUARTER DAY
  - partes de fecha
plantilla: curso
---

## Explicación

`Date.Year`, `Date.Month`, `Date.QuarterOfYear` y `Date.Day` extraen componentes del calendario.

## Ejemplo [1] · Extraer componentes

```powerquery
let F = #date(2026,2,3) in [anio=Date.Year(F), mes=Date.Month(F), trimestre=Date.QuarterOfYear(F), dia=Date.Day(F)]
```

Se conservan los cuatro componentes en un registro.

### Resultado

[anio=2026, mes=2, trimestre=1, dia=3].

## Para recordar

El mes por sí solo mezcla años distintos.
