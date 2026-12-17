---
titulo: WINDOW_SUM y WINDOW_AVG
orden: 90
busqueda:
  - window function
  - ventana móvil
  - rolling average
plantilla: curso
---

## Explicación

Agregan una ventana de marcas con límites relativos opcionales.

## Ejemplo [1] · Promedio móvil de dos meses

1. Vista mensual ascendente
2. WINDOW_AVG(SUM([Ventas]),-1,0)
3. Table (Down).

### Resultado

600, 425, 575; el primer mes usa solo la marca disponible.

## Para recordar

Los límites -1 y 0 incluyen anterior y actual.
