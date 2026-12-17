---
titulo: Union
orden: 90
busqueda:
  - append
  - wildcard union
  - apilar CSV
plantilla: curso
---

## Explicación

Una unión apila filas de tablas compatibles, en lugar de añadir columnas.

## Ejemplo [1] · Apilar meses

1. Divide ventas.csv en dos CSV, enero-febrero y marzo, misma estructura
2. usa New Union con ambos, si el conector lo admite.

### Resultado

8 filas, ventas 1750; no se eliminan duplicados automáticamente.

## Para recordar

Homologa nombres y tipos de columnas.
