---
titulo: MAP y BYROW/BYCOL
orden: 40
busqueda:
  - MAP
  - BYROW
  - BYCOL
plantilla: curso
---

## Explicación

Aplican una LAMBDA a elementos, filas o columnas de una matriz.

## Ejemplo [1] · Calcular importe fila a fila

```excel
=BYROW(Sales!E2:F3,LAMBDA(fila,PRODUCT(fila)))
```

BYROW debe devolver un valor por fila. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

200 y 300.

## Para recordar

BYROW debe devolver un valor por fila.

## Nota

Microsoft 365 / Excel 2024.
