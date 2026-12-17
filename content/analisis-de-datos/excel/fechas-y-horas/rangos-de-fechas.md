---
titulo: Rangos de fechas
orden: 100
busqueda:
  - ventas por mes
  - intervalo fechas
plantilla: curso
---

## Explicación

Filtran periodos con un límite inferior y un límite superior exclusivo.

## Ejemplo [1] · Ventas de enero

```excel probar
=SUMIFS(tSales[amount],tSales[status],"completed",tSales[order_date],">="&DATE(2026,1,1),tSales[order_date],"<"&DATE(2026,2,1))
```

\>= inicio y < siguiente inicio también admite timestamps.

### Resultado

500\.

## Para recordar

\>= inicio y < siguiente inicio también admite timestamps.
