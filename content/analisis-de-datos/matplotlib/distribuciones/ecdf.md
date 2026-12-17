---
titulo: ecdf
orden: 60
busqueda:
  - ecdf
  - distribución acumulada
  - percentiles
plantilla: curso
---

## Explicación

`ecdf()` muestra la proporción de observaciones menores o iguales a cada valor sin intervalos arbitrarios.

## Ejemplo [1] · Ver la proporción acumulada de pedidos

```python probar
fig, ax = plt.subplots()
ax.ecdf([20, 40, 60, 80])
```

Cada observación aporta una cuarta parte.

### Resultado

Escalones que alcanzan 0.25, 0.50, 0.75 y 1.

## Para recordar

El último escalón alcanza 1 para una muestra válida.
