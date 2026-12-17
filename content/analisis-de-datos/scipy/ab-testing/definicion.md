---
titulo: A/B testing y decisiones de negocio
orden: 10
busqueda:
  - ab
  - testing
  - conversion
  - lift
  - experimento
plantilla: curso
---

## Explicación

Un experimento A/B compara variantes asignadas de forma aleatoria. Debe definir unidad experimental, métrica, efecto mínimo y criterio de decisión antes del análisis.

## Ejemplo [1] · Calcular tasas de dos variantes

```python probar
tasas = conversiones[:, 0]/conversiones.sum(axis=1)
print(tasas)
```

A y B tienen 200 observaciones independientes cada uno.

### Resultado

```text
[0.2 0.3]
```

## Para recordar

Analiza magnitud, incertidumbre y diseño además del p-value.
