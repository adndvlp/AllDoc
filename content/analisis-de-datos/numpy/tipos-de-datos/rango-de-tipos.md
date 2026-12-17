---
titulo: Rango de tipos
orden: 60
busqueda:
  - Rango de tipos
  - consultar límites numéricos.
plantilla: curso
---

## Explicación

iinfo describe los límites de enteros y finfo la precisión y rango de flotantes.

## Ejemplo [1] · Consultar límites numéricos

```python probar
print(np.iinfo(np.int8).min, np.iinfo(np.int8).max)
print(np.finfo(np.float64).eps)
```

Antes de reducir bytes, comprueba que los valores caben.

### Resultado · Ver resultado en NumPy 2.3.5

```text
-128 127
2.220446049250313e-16
```

## Para recordar

Antes de reducir bytes, comprueba que los valores caben.
