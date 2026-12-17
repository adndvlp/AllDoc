---
titulo: Tablas híbridas y particiones
orden: 70
busqueda:
  - hybrid table
  - partition
  - realtime incremental refresh
plantilla: curso
---

## Explicación

Una tabla híbrida combina particiones Import con una partición DirectQuery para datos recientes en escenarios compatibles.

## Ejemplo [1] · Diseñar histórico y reciente

1. En modelo compatible configura actualización incremental con opción de datos en tiempo real si disponible.
2. Revisa particiones tras publicar y actualizar.

### Resultado

Histórico en Import y segmento reciente DirectQuery si se cumplen requisitos; el detalle depende de política.

## Para recordar

Equilibra actualidad y rendimiento con requisitos de capacidad.
