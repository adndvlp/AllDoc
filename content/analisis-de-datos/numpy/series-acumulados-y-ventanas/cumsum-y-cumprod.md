---
titulo: cumsum y cumprod
orden: 20
busqueda:
  - cumsum y cumprod
  - calcular ventas acumuladas y factores compuestos.
plantilla: curso
---

## Explicación

cumsum suma progresivamente; cumprod multiplica progresivamente.

## Ejemplo [1] · Calcular ventas acumuladas y factores compuestos

```python probar
print(np.cumsum(importes))
print(np.cumprod([1.1, 1.2, 0.9]).round(3))
```

Cada posición incluye el valor actual y los anteriores; el producto usa factores en lugar de importes.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 100  350  500  900 1200 1400]
[1.1   1.32  1.188]
```

## Para recordar

Sin axis, estas funciones operan sobre la versión aplanada del array.
