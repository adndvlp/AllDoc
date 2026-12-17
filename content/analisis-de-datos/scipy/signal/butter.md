---
titulo: Filtros Butterworth
orden: 40
busqueda:
  - butter
  - sosfilt
  - paso
  - bajo
plantilla: curso
---

## Explicación

Diseña filtros de frecuencia; las secciones de segundo orden permiten aplicación numéricamente estable.

## Ejemplo [1] · Atenuar alternancia rápida

```python probar
from scipy.signal import butter, sosfilt
sos = butter(2, 2, fs=20, output='sos')
x = 10+np.tile([1.,-1.], 50)
y = sosfilt(sos, x)
print(round(float(np.std(y[-40:])), 3))
```

Se mide dispersión final evitando el transitorio inicial.

### Resultado

```text
0.0
```

## Para recordar

Un filtro causal puede introducir retraso.
