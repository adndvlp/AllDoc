---
titulo: DATEADD y SAMEPERIODLASTYEAR
orden: 30
busqueda:
  - dateadd
  - sameperiodlastyear
  - año anterior
  - mes anterior
plantilla: curso
---

## Explicación

Desplazan el conjunto de fechas actual por un intervalo o un año para recalcular una medida.

## Ejemplo [1] · Comparar ventas de febrero

```dax
Ventas mes anterior = CALCULATE([Ventas], DATEADD(Calendario[Date], -1, MONTH))
Ventas año anterior = CALCULATE([Ventas], SAMEPERIODLASTYEAR(Calendario[Date]))
```

### Resultado

En febrero 2026: mes anterior 200, año anterior 200.

## Para recordar

Usa fechas continuas y calendario marcado para la forma clásica.

## Nota

Crea cada medida por separado.
