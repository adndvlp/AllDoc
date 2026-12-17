---
titulo: Parsear y extraer componentes
orden: 20
busqueda:
  - lubridate
  - YEAR
  - MONTH
  - DAY
plantilla: curso
---

## Explicación

`ymd()`, `dmy()`, `year()`, `month()` y `day()` son funciones de lubridate para interpretar o extraer partes.

## Ejemplo [1] · Extraer meses

```r probar
lubridate::month(pedidos$fecha)
```

Devuelve número de mes.

### Resultado

`c(3, 3, 3, 4, 4, 4)`.

## Para recordar

El orden de ymd y dmy describe el formato.

## Nota

Requiere lubridate.
