---
titulo: find_peaks
orden: 20
busqueda:
  - find_peaks
  - height
  - prominence
plantilla: curso
---

## Explicación

Encuentra máximos locales y permite filtrar por altura, prominencia y distancia.

## Ejemplo [1] · Detectar picos prominentes

```python probar
from scipy.signal import find_peaks
p, prop = find_peaks([1,5,2,6,1], prominence=3)
print(p, prop['prominences'])
```

La prominencia mide cuánto sobresale el pico del entorno.

### Resultado

```text
[1 3] [3. 5.]
```

## Para recordar

No confundir picos detectados con causas de negocio.
