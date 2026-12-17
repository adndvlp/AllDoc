---
titulo: Mínimos cuadrados
orden: 110
busqueda:
  - Mínimos cuadrados
  - ajustar ingresos lineales según inversión.
plantilla: curso
---

## Explicación

linalg.lstsq encuentra coeficientes que minimizan la norma del residuo Ax-b.

## Ejemplo [1] · Ajustar ingresos lineales según inversión

```python probar
x = np.array([1, 2, 3])
y = np.array([3, 5, 7])
a = np.column_stack((x, np.ones(3)))
coef, *_ = np.linalg.lstsq(a, y, rcond=None)
print(coef.round(3))
```

No requiere un sistema cuadrado; la calidad de la predicción depende del modelo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[2. 1.]
```

## Para recordar

No requiere un sistema cuadrado; la calidad de la predicción depende del modelo.
