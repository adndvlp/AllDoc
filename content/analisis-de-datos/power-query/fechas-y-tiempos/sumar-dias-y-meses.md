---
titulo: Sumar días y meses
orden: 40
busqueda:
  - DATEADD
  - sumar meses
  - vencimiento
plantilla: curso
---

## Explicación

`Date.AddDays`, `Date.AddMonths` y `Date.AddYears` desplazan fechas por unidades de calendario.

## Ejemplo [1] · Calcular vencimiento a 30 días

```powerquery
Date.AddDays(#date(2026,1,5),30)
```

Desplaza la fecha original treinta días.

### Resultado

2026-02-04.

## Para recordar

Un mes no siempre contiene treinta días.
