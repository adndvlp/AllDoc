---
titulo: Métricas de conversión y lift
orden: 20
busqueda:
  - conversion
  - lift
  - puntos
  - porcentuales
plantilla: curso
---

## Explicación

El cambio absoluto resta tasas; el lift relativo divide el cambio por la tasa de control.

## Ejemplo [1] · Calcular cambio absoluto y relativo

```python probar
a, b = conversiones[:, 0]/conversiones.sum(axis=1)
print(round((b-a)*100, 2), round((b/a-1)*100, 2))
```

La primera salida son puntos porcentuales y la segunda porcentaje relativo.

### Resultado

```text
10.0 50.0
```

## Para recordar

10 puntos porcentuales no equivalen a 10% relativo.
