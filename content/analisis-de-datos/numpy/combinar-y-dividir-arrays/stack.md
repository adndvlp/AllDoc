---
titulo: stack
orden: 30
busqueda:
  - stack
  - comparar dos escenarios de ventas.
plantilla: curso
---

## Explicación

Apila arrays de la misma forma introduciendo un eje nuevo.

## Ejemplo [1] · Comparar dos escenarios de ventas

```python probar
a = np.stack([ventas, ventas + 10], axis=0)
print(a.shape)
print(a[1])
```

A diferencia de concatenate, aumenta ndim en uno.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(2, 3, 4)
[[110 160 210 260]
 [160 210 260 360]
 [210 210 210 160]]
```

## Para recordar

A diferencia de concatenate, aumenta ndim en uno.
