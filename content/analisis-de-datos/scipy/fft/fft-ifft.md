---
titulo: FFT e IFFT
orden: 20
busqueda:
  - fft
  - ifft
  - transformada
  - inversa
plantilla: curso
---

## Explicación

fft transforma a frecuencia; ifft reconstruye la señal temporal a partir de coeficientes complejos.

## Ejemplo [1] · Transformar y reconstruir

```python probar
from scipy.fft import fft, ifft
x = np.array([1,2,3,4])
print(np.round(ifft(fft(x)).real, 6))
```

Se recuperan los valores originales.

### Resultado

```text
[1. 2. 3. 4.]
```

## Para recordar

La inversa reconstruye salvo errores de redondeo.
