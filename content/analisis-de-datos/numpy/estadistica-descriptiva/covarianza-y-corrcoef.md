---
titulo: Covarianza y corrcoef
orden: 50
busqueda:
  - Covarianza y corrcoef
  - medir relación lineal entre inversión e ingresos.
plantilla: curso
---

## Explicación

cov calcula covarianza; corrcoef normaliza esa relación como correlación de Pearson.

## Ejemplo [1] · Medir relación lineal entre inversión e ingresos

```python probar
x = [1, 2, 3]
y = [2, 4, 6]
print(np.cov(x, y))
print(np.corrcoef(x, y))
```

Correlación no implica causalidad; una variable constante hace indefinida la correlación.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[1. 2.]
 [2. 4.]]
[[1. 1.]
 [1. 1.]]
```

## Para recordar

Correlación no implica causalidad; una variable constante hace indefinida la correlación.
