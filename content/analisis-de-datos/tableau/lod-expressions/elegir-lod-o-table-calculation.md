---
titulo: Elegir LOD o table calculation
orden: 60
busqueda:
  - LOD vs table calc
  - cuándo usar
plantilla: curso
---

## Explicación

LOD define granularidad de agregación; table calculation opera sobre marcas de una vista concreta.

## Ejemplo [1] · Comparar enfoques

1. Crea vista mensual y RUNNING_SUM(SUM([Ventas]))
2. añade MIN({ FIXED : SUM([Ventas]) }).

### Resultado

Acumulado cambia 600,850,1750; total fijo es 1750 en cada marca.

## Para recordar

Para valor previo usa LOOKUP; para total fijo por cliente usa FIXED.
