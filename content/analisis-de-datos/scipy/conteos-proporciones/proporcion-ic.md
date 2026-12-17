---
titulo: Intervalo de proporción
orden: 60
busqueda:
  - binomtest
  - proportion_ci
  - clopper
  - pearson
plantilla: curso
---

## Explicación

Estima incertidumbre de una proporción binomial con un intervalo.

## Ejemplo [1] · Estimar conversión de B

```python probar
r = stats.binomtest(60, 200).proportion_ci(confidence_level=0.95, method='exact')
print(round(r.low, 4), round(r.high, 4))
```

Los extremos están en escala de 0 a 1.

### Resultado

```text
0.2374 0.3686
```

## Para recordar

El intervalo exacto binomial puede ser conservador.
