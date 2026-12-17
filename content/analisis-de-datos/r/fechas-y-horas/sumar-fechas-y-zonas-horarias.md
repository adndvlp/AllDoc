---
titulo: Sumar fechas y zonas horarias
orden: 50
busqueda:
  - DATE_ADD
  - calendario
  - timezone
plantilla: curso
---

## Explicación

`days()`, `months()` y `%m+%` realizan aritmética de calendario; `with_tz()` cambia la representación de un instante.

## Ejemplo [1] · Sumar un mes al fin de enero

```r probar
lubridate::add_with_rollback(as.Date("2026-01-31"), lubridate::period(months = 1))
```

Se ajusta al último día válido.

### Resultado

2026-02-28.

## Para recordar

Un mes no equivale siempre a 30 días.

## Nota

Requiere lubridate; para instantes especifica tz.
