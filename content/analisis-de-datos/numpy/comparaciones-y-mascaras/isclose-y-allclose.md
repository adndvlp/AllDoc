---
titulo: isclose y allclose
orden: 70
busqueda:
  - isclose y allclose
  - comparar dos totales flotantes.
plantilla: curso
---

## Explicación

Comparan números flotantes con tolerancia; allclose resume si todos los pares son cercanos.

## Ejemplo [1] · Comparar dos totales flotantes

```python probar
print(0.1 + 0.2 == 0.3)
print(np.isclose(0.1 + 0.2, 0.3))
print(np.allclose([0.1 + 0.2, 1.0], [0.3, 1.0]))
```

Para decimales calculados evita depender siempre de ==.

### Resultado · Ver resultado en NumPy 2.3.5

```text
False
True
True
```

## Para recordar

Para decimales calculados evita depender siempre de ==.
