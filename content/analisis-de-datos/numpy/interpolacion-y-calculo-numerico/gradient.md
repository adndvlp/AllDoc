---
titulo: gradient
orden: 30
busqueda:
  - gradient
  - estimar cambio por unidad de tiempo.
plantilla: curso
---

## Explicación

gradient aproxima derivadas mediante diferencias finitas, con reglas especiales en bordes.

## Ejemplo [1] · Estimar cambio por unidad de tiempo

```python probar
print(np.gradient([0.0, 4.0, 16.0], 2))
```

Indica el espaciado si las observaciones no están separadas por una unidad.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[2. 4. 6.]
```

## Para recordar

Indica el espaciado si las observaciones no están separadas por una unidad.
