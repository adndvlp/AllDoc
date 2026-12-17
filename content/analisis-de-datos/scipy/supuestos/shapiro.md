---
titulo: Shapiro-Wilk
orden: 20
busqueda:
  - shapiro
  - test
  - normal
plantilla: curso
---

## Explicación

Contrasta normalidad de una muestra.

## Ejemplo [1] · Evaluar tiempos antes de un cambio

```python probar
r = stats.shapiro(antes)
print(round(r.pvalue, 4))
```

Un p bajo aporta evidencia contra normalidad.

### Resultado

```text
0.8369
```

## Para recordar

Requiere al menos tres observaciones.
