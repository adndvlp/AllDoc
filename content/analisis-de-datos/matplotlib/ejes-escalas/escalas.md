---
titulo: set_xscale y set_yscale
orden: 40
busqueda:
  - log
  - linear
  - logarítmica
  - escala
plantilla: curso
---

## Explicación

`set_xscale()` y `set_yscale()` cambian la escala. La logarítmica muestra relaciones multiplicativas.

## Ejemplo [1] · Comparar órdenes de magnitud

```python probar
fig, ax = plt.subplots()
ax.plot([1, 2, 3], [10, 100, 1000], marker='o')
ax.set_yscale('log')
```

Cada aumento por factor 10 ocupa la misma distancia vertical.

### Resultado

Puntos en 10, 100 y 1000 equidistantes en y.

## Para recordar

Una escala logarítmica convencional requiere valores positivos para que se representen normalmente.
