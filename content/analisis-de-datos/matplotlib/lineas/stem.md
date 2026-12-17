---
titulo: stem
orden: 40
busqueda:
  - stem
  - tallos
  - valores discretos
plantilla: curso
---

## Explicación

`stem()` representa valores discretos con segmentos desde una línea base hasta cada punto.

## Ejemplo [1] · Mostrar pedidos discretos

```python probar
fig, ax = plt.subplots()
ax.stem([1, 2, 3], [4, 7, 3])
```

Cada tallo representa un conteo.

### Resultado

Tres tallos con alturas 4, 7 y 3.

## Para recordar

No une valores consecutivos con una curva.
