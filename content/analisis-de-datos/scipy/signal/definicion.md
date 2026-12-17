---
titulo: Procesamiento de señales
orden: 10
busqueda:
  - signal
  - find_peaks
  - savgol_filter
  - butter
plantilla: curso
---

## Explicación

Analiza secuencias medidas en el tiempo para suavizar ruido, detectar patrones o aplicar filtros.

## Ejemplo [1] · Detectar picos de demanda

```python probar
from scipy.signal import find_peaks
p, prop = find_peaks([1,5,2,6,1], height=4)
print(p)
```

Los índices de los dos máximos locales son 1 y 3.

### Resultado

```text
[1 3]
```

## Para recordar

Conoce la frecuencia de muestreo antes de diseñar filtros.
