---
titulo: nan_to_num
orden: 30
busqueda:
  - nan_to_num
  - limpiar un conjunto de importes.
plantilla: curso
---

## Explicación

Sustituye NaN e infinitos por valores elegidos. Por defecto los infinitos se reemplazan por extremos finitos del dtype.

## Ejemplo [1] · Limpiar un conjunto de importes

```python probar
print(np.nan_to_num(invalidos, nan=0, posinf=0, neginf=0))
```

Es una sustitución, no una imputación estadística; decide el valor según el negocio.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100.   0.   0.   0. 300.]
```

## Para recordar

Es una sustitución, no una imputación estadística; decide el valor según el negocio.
