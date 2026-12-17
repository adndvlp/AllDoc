---
titulo: Selector de métricas
orden: 30
busqueda:
  - metric switch
  - selector KPI
plantilla: curso
---

## Explicación

Un parámetro puede determinar cuál de varios cálculos se muestra.

## Ejemplo [1] · Alternar ventas y beneficio

1. Crea parámetro string Metrica con Ventas y Beneficio
2. cálculo CASE [Metrica] WHEN 'Ventas' THEN SUM([Ventas]) WHEN 'Beneficio' THEN SUM([Ventas]-[Costo]) END
3. ponlo en Text.

### Resultado

El control alterna 1750 y 640.

## Para recordar

Las ramas deben devolver tipos compatibles.
