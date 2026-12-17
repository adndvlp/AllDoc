---
titulo: Inteligencia temporal
orden: 10
busqueda:
  - time intelligence
  - fechas
  - periodos
plantilla: curso
---

## Explicación

DAX puede recalcular medidas para periodos anteriores, acumulados o ventanas temporales usando el calendario común.

## Ejemplo [1] · Comparar meses

1. Crea matriz Calendario[AñoMes] con Ventas.
2. Filtra Año=2026 y excluye meses sin ventas si es necesario.

### Resultado

2026-01: 200; 2026-02: 600.

## Para recordar

Filtra por Calendario, no por columnas de fecha de hechos en los ejemplos.
