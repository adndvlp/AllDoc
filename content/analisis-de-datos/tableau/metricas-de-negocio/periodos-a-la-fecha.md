---
titulo: Periodos a la fecha
orden: 60
busqueda:
  - acumulado año
  - trimestre
  - mes
plantilla: curso
---

## Explicación

MTD, QTD y YTD incluyen fechas desde el inicio del mes, trimestre o año hasta una fecha de corte.

## Ejemplo [1] · Calcular MTD al 10 de marzo

Fórmula agregada SUM(IF [Fecha]>=DATETRUNC('month',#2025-03-10#) AND [Fecha]<=#2025-03-10# THEN [Ventas] ELSE 0 END).

### Resultado

800\.

## Para recordar

Usa fecha de corte explícita para reproducir.
