---
titulo: FORECAST.ETS
orden: 40
busqueda:
  - ETS
  - estacionalidad
plantilla: curso
---

## Explicación

Estima valores en series temporales mediante suavizado exponencial.

## Ejemplo [1] · Proyectar serie regular

En Scratch A2:A25 introduce fechas mensuales del 1 de enero de 2024 al 1 de diciembre de 2025; B2:B25=100 en cada mes. Usa =FORECAST.ETS(DATE(2026,1,1),B2:B25,A2:A25,1). Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Alrededor de 100 para una serie constante.

## Para recordar

Usa una frecuencia temporal regular y suficiente historial; dos meses no bastan para validar estacionalidad.

## Nota

Disponible en Excel de escritorio compatible; no asumir disponibilidad en web o móvil.
