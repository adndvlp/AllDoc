---
titulo: Fechas y horas
orden: 10
busqueda:
  - Date
  - lubridate
  - fechas
plantilla: curso
---

## Explicación

Las fechas permiten ordenar eventos, calcular intervalos y agrupar por periodos.

## Ejemplo [1] · Convertir formato día mes año

```r probar
as.Date("15/03/2026", format = "%d/%m/%Y")
```

El formato describe el texto de entrada.

### Resultado

2026-03-15.

## Para recordar

Convierte texto a fecha antes de comparar intervalos.
