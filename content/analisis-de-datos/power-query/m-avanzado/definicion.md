---
titulo: M avanzado
orden: 10
busqueda:
  - M avanzado
  - evaluación diferida
  - funciones de orden superior
plantilla: curso
---

## Explicación

M admite funciones como valores, evaluación por dependencias y construcción programática de listas y tablas.

## Ejemplo [1] · Evaluar solo el resultado necesario

```powerquery
let NoUsado = error "No necesario", Total = 100 + 200 in Total
```

El valor no referenciado no necesita evaluarse en este ejemplo.

### Resultado

300, sin el error de NoUsado.

## Para recordar

Usa técnicas avanzadas cuando simplifiquen la lógica; no por defecto.
