---
titulo: Calculation Groups
orden: 20
busqueda:
  - selectedmeasure
  - calculation item
plantilla: curso
---

## Explicación

Un grupo contiene elementos de cálculo que transforman la medida seleccionada usando SELECTEDMEASURE.

## Ejemplo [1] · Crear elemento de año anterior

1. En copia del modelo, crea grupo de cálculo Periodo en vista Modelo y elemento Año anterior con expresión `CALCULATE(SELECTEDMEASURE(), SAMEPERIODLASTYEAR(Calendario[Date]))`.
2. Añade Ventas y el elemento a una matriz por año-mes.

### Resultado

Febrero 2026 con Año anterior: 200.

## Para recordar

Utiliza medidas explícitas y revisa precedencia.

## Nota

Revisa compatibilidad, formato dinámico y advertencia sobre medidas implícitas.
