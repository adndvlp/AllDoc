---
titulo: Extraer texto y reemplazar
orden: 30
busqueda:
  - extract
  - replace
  - Text.Start
plantilla: curso
---

## Explicación

Extraer una parte o sustituir fragmentos permite estandarizar campos sin cambiar filas.

## Ejemplo [1] · Extraer prefijo

1. En Sucios agrega columna personalizada `Text.Start([Codigo], 2)` con nombre Prefijo.

### Resultado

Id 1: MX; Id 2: ES; Id 4: null.

## Para recordar

Conserva texto original si necesitas auditar.
