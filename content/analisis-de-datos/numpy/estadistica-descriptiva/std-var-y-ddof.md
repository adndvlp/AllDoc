---
titulo: std, var y ddof
orden: 30
busqueda:
  - std, var y ddof
  - comparar dispersión poblacional y muestral.
plantilla: curso
---

## Explicación

var calcula varianza y std su raíz. ddof=0 divide entre N; ddof=1 divide entre N-1.

## Ejemplo [1] · Comparar dispersión poblacional y muestral

```python probar
a = np.array([10, 20, 30])
print(np.var(a).round(2), np.std(a).round(2))
print(np.var(a, ddof=1), np.std(a, ddof=1))
```

Usa ddof=1 para la varianza muestral convencional; la desviación resultante no es un estimador insesgado exacto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
66.67 8.16
100.0 10.0
```

## Para recordar

Usa ddof=1 para la varianza muestral convencional; la desviación resultante no es un estimador insesgado exacto.
