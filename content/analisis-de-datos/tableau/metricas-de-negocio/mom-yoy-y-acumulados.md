---
titulo: MoM, YoY y acumulados
orden: 50
busqueda:
  - growth
  - MoM
  - YoY
  - YTD
  - MTD
  - QTD
plantilla: curso
---

## Explicación

MoM compara meses consecutivos; YoY compara el mismo periodo del año anterior; MTD/QTD/YTD acumulan desde inicio del periodo correspondiente.

## Ejemplo [1] · Crecimiento MoM

1. Vista mensual ascendente
2. SUM([Ventas])/LOOKUP(SUM([Ventas]),-1)-1 con Table (Down)
3. formato Percentage.

### Resultado

Febrero -58.33%; marzo 260%; enero NULL. El dataset no tiene año previo para YoY.

## Para recordar

No calcules YoY con el mes anterior.
