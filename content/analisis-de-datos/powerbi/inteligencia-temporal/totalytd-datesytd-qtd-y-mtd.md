---
titulo: TOTALYTD, DATESYTD, QTD y MTD
orden: 40
busqueda:
  - totalytd
  - datesytd
  - totalqtd
  - totalmtd
plantilla: curso
---

## Explicación

Calculan acumulados desde el inicio del año, trimestre o mes hasta la fecha del contexto.

## Ejemplo [1] · Calcular ventas YTD

```dax
Ventas YTD = TOTALYTD([Ventas], Calendario[Date])
```

### Resultado

Enero 2026: 200; febrero 2026: 800.

## Para recordar

Un acumulado se reinicia al comenzar su periodo.

## Nota

Equivalente clásico: CALCULATE([Ventas], DATESYTD(Calendario[Date])); TOTALQTD y TOTALMTD cambian el inicio del periodo.
