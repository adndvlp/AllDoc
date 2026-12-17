---
titulo: Procesamiento multidimensional
orden: 10
busqueda:
  - ndimage
  - gaussian_filter
  - label
  - zoom
plantilla: curso
---

## Explicación

Aplica filtros y operaciones geométricas a arreglos multidimensionales, como imágenes o mapas de intensidad.

## Ejemplo [1] · Suavizar un mapa de intensidad

```python probar
from scipy.ndimage import gaussian_filter
x = np.array([[0.,0.,0.],[0.,9.,0.],[0.,0.,0.]])
print(np.round(gaussian_filter(x, sigma=1), 2))
```

La intensidad central se reparte entre vecinos.

### Resultado

```text
[[0.79 1.09 0.79]
 [1.09 1.5  1.09]
 [0.79 1.09 0.79]]
```

## Para recordar

Los filtros cambian valores y pueden alterar los bordes.
