---
titulo: Calendario
orden: 80
busqueda:
  - List.Dates
  - tabla calendario
  - fechas continuas
plantilla: curso
---

## Explicación

Una tabla calendario contiene una fila por fecha, útil para periodos sin ventas y modelos de datos.

## Ejemplo [1] · Generar siete días consecutivos

```powerquery
Table.FromList(List.Dates(#date(2026,1,1), 7, #duration(1,0,0,0)), Splitter.SplitByNothing(), {"fecha"})
```

List.Dates empieza el día indicado y suma una duración diaria.

### Resultado

7 filas del 1 al 7 de enero de 2026.

## Para recordar

Usa un intervalo continuo con límites claros.
