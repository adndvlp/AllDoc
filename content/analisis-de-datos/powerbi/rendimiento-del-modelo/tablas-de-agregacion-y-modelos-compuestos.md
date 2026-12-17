---
titulo: Tablas de agregación y modelos compuestos
orden: 60
busqueda:
  - composite model
  - aggregation table
  - dual mode
plantilla: curso
---

## Explicación

Los modelos compuestos combinan modos de almacenamiento; agregaciones precomputadas pueden resolver consultas sin leer todo el detalle.

## Ejemplo [1] · Diseñar agregado mensual

1. En modelo de prueba DirectQuery crea tabla agregada Import por mes y categoría con suma de importe completado.
2. Configura Administrar agregaciones y verifica consulta por mes/categoría.

### Resultado

Con configuración válida, el motor puede usar agregado; enero 2026 Tecnologia 200 y febrero Muebles 450.

## Para recordar

Agregación y detalle deben conservar semántica compatible.

## Nota

No es automático: requiere origen, columnas y mapeo compatibles. Inspecciona la consulta real.
