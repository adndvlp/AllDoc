---
titulo: Errores tipo I y II
orden: 60
busqueda:
  - alpha
  - beta
  - falso
  - positivo
  - falso
  - negativo
plantilla: curso
---

## Explicación

Tipo I: rechazar H0 siendo verdadera. Tipo II: no rechazarla siendo falsa.

## Ejemplo [1] · Simular falsos positivos bajo H0

```python probar
rng = np.random.default_rng(42)
x = rng.normal(100, 10, size=(2000, 20))
p = stats.ttest_1samp(x, 100, axis=1).pvalue
print(round(np.mean(p <= 0.05), 3))
```

Se estima la frecuencia de falsos positivos en un modelo donde H0 es verdadera.

### Resultado

```text
0.046
```

## Para recordar

Potencia = 1-beta; no rechazar no demuestra igualdad.
