---
titulo: isnan, isinf e isfinite
orden: 20
busqueda:
  - isnan, isinf e isfinite
  - identificar valores problemáticos.
plantilla: curso
---

## Explicación

isnan detecta NaN, isinf detecta infinitos e isfinite detecta números finitos.

## Ejemplo [1] · Identificar valores problemáticos

```python probar
print(np.isnan(invalidos))
print(np.isinf(invalidos))
print(np.isfinite(invalidos))
```

Las tres máscaras distinguen valores faltantes, infinitos y observaciones numéricas finitas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[False  True False False False]
[False False  True  True False]
[ True False False False  True]
```

## Para recordar

Un NaN no es cero ni infinito.
