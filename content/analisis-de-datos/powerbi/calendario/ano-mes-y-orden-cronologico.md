---
titulo: Año, mes y orden cronológico
orden: 20
busqueda:
  - YEAR
  - MONTH
  - FORMAT
  - sort
plantilla: curso
---

## Explicación

Deriva atributos de la fecha y un orden numérico para etiquetas de mes.

## Ejemplo [1] · Crear columnas de calendario

```dax
Año = YEAR(Calendario[Date])
MesN = MONTH(Calendario[Date])
Mes = FORMAT(Calendario[Date], "mmmm", "es-MX")
AñoMes = FORMAT(Calendario[Date], "yyyy-MM")
AñoMesN = YEAR(Calendario[Date]) * 100 + MONTH(Calendario[Date])
```

### Resultado

2026-02-10: Año 2026, MesN 2, Mes febrero, AñoMes 2026-02, AñoMesN 202602.

## Para recordar

AñoMes debe distinguir años.

## Nota

Crea cada columna por separado; ordena Mes por MesN y AñoMes por AñoMesN.
