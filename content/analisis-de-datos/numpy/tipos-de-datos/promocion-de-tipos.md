---
titulo: Promoción de tipos
orden: 50
busqueda:
  - Promoción de tipos
  - combinar enteros con decimales.
plantilla: curso
---

## Explicación

Al combinar dtypes NumPy elige un tipo común según sus reglas de promoción. result_type permite consultarlo.

## Ejemplo [1] · Combinar enteros con decimales

```python probar
a = np.array([1, 2], dtype=np.int32)
b = np.array([0.5, 1.5], dtype=np.float64)
print(np.result_type(a, b))
print(a + b)
```

No supongas que toda mezcla conserva el dtype original; NumPy 2 cambió reglas para escalares Python.

### Resultado · Ver resultado en NumPy 2.3.5

```text
float64
[1.5 3.5]
```

## Para recordar

No supongas que toda mezcla conserva el dtype original; NumPy 2 cambió reglas para escalares Python.
