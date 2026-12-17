---
titulo: gaussian_filter
orden: 20
busqueda:
  - gaussian_filter
  - suavizado
  - imagen
plantilla: curso
---

## Explicación

Suaviza un arreglo con un núcleo gaussiano de desviación sigma.

## Ejemplo [1] · Suavizar una línea de intensidad

```python probar
from scipy.ndimage import gaussian_filter
print(np.round(gaussian_filter(np.array([0.,0.,9.,0.,0.]), sigma=1), 2))
```

La salida conserva el tamaño.

### Resultado

```text
[0.53 2.18 3.59 2.18 0.53]
```

## Para recordar

Sigma mayor produce más suavizado.
