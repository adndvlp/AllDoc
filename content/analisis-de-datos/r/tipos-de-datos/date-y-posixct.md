---
titulo: Date y POSIXct
orden: 50
busqueda:
  - fecha
  - timestamp
  - timezone
plantilla: curso
---

## Explicación

`Date` representa fechas; `POSIXct` instantes con hora y zona horaria.

## Ejemplo [1] · Crear una fecha y una hora

```r probar
as.Date("2026-03-01")
as.POSIXct("2026-03-01 12:00:00", tz = "UTC")
```

La zona es explícita.

### Resultado

Fecha 2026-03-01 e instante 2026-03-01 12:00:00 UTC.

## Para recordar

No compares cadenas de fechas si necesitas aritmética temporal.
