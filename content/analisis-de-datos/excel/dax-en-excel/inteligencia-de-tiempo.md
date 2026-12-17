---
titulo: Inteligencia de tiempo
orden: 120
busqueda:
  - time intelligence
  - DATEADD
  - YTD
plantilla: curso
---

## Explicación

Utiliza una tabla de fechas para comparar periodos y acumular métricas.

## Ejemplo [1] · Ventas acumuladas del año

```dax
VentasYTD := TOTALYTD([Ventas], tCalendar[date])
```

Usa la fecha del calendario, no una columna de hechos dispersa. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

En pivot con meses del calendario: enero 500, febrero 1200.

## Para recordar

Usa la fecha del calendario, no una columna de hechos dispersa.

## Nota

Requiere tCalendar relacionada y marcada como tabla de fechas según la versión.
