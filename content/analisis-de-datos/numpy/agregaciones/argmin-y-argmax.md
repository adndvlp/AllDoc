---
titulo: argmin y argmax
orden: 60
busqueda:
  - argmin y argmax
  - identificar la sucursal del mejor primer trimestre.
plantilla: curso
---

## Explicación

Devuelven el índice de la primera aparición de un mínimo o máximo, no el valor.

## Ejemplo [1] · Identificar la sucursal del mejor primer trimestre

```python probar
i = np.argmax(ventas[:, 0])
print(i, sucursales[i])
print(np.argmin(importes))
```

Con axis=None el índice corresponde al array aplanado.

### Resultado · Ver resultado en NumPy 2.3.5

```text
2 Sur
0
```

## Para recordar

Con axis=None el índice corresponde al array aplanado.
