---
titulo: Notebooks
orden: 60
busqueda:
  - Notebooks
  - explorar ventas en un notebook
plantilla: curso
---

## Explicación

Los notebooks combinan celdas SQL, Python y texto para análisis reproducible.

## Ejemplo [1] · Explorar ventas en un notebook

1. Crea un notebook de prueba con recursos autorizados.
2. En una celda SQL ejecuta SELECT SUM(AMOUNT) FROM ALLDOC_LAB.PRACTICE.ORDERS WHERE STATUS='completed'.
3. Revisa la tabla de salida y detén el runtime al terminar.

### Resultado

1300; el resultado queda asociado a la celda.

## Para recordar

El runtime y los paquetes determinan qué código puede ejecutarse.
