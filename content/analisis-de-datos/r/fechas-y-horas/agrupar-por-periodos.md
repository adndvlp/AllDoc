---
titulo: Agrupar por periodos
orden: 30
busqueda:
  - fecha por mes
  - año-mes
  - DATE_FORMAT
plantilla: curso
---

## Explicación

`floor_date()` aproxima al inicio de un periodo; `format()` representa fechas como texto.

## Ejemplo [1] · Obtener inicio de mes

```r probar
lubridate::floor_date(pedidos$fecha, "month")
```

Se conserva la clase Date.

### Resultado

Tres fechas 2026-03-01 y tres 2026-04-01.

## Para recordar

Conserva el año al agrupar varios años.
