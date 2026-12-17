---
titulo: Savitzky-Golay
orden: 30
busqueda:
  - savgol_filter
  - window_length
  - polyorder
plantilla: curso
---

## Explicación

Suaviza una serie mediante ajustes polinómicos locales.

## Ejemplo [1] · Suavizar una secuencia

```python probar
from scipy.signal import savgol_filter
print(np.round(savgol_filter([10,12,9,13,11,14,12], 5, 2), 2))
```

Se devuelve una serie del mismo largo.

### Resultado

```text
[10.26 10.77 11.14 10.94 12.8  13.   12.2 ]
```

## Para recordar

La ventana debe ser adecuada para la escala temporal.
