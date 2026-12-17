---
titulo: count_nonzero
orden: 50
busqueda:
  - count_nonzero
  - contar ventas que superan el objetivo.
plantilla: curso
---

## Explicación

Cuenta elementos distintos de cero, o True cuando recibe una máscara.

## Ejemplo [1] · Contar ventas que superan el objetivo

```python probar
print(np.count_nonzero(importes > 200))
print(np.count_nonzero(ventas >= 200, axis=1))
```

size cuenta todos los elementos; count_nonzero solo los verdaderos o no cero.

### Resultado · Ver resultado en NumPy 2.3.5

```text
3
[2 3 3]
```

## Para recordar

size cuenta todos los elementos; count_nonzero solo los verdaderos o no cero.
