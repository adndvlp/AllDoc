---
titulo: Transformadas de Fourier
orden: 10
busqueda:
  - fft
  - rfft
  - rfftfreq
  - frecuencia
plantilla: curso
---

## Explicación

Descompone una señal en componentes de frecuencia. Es útil para identificar periodicidades en datos regularmente muestreados.

## Ejemplo [1] · Encontrar frecuencia dominante

```python probar
from scipy.fft import rfft, rfftfreq
t = np.arange(100)/100
x = np.sin(2*np.pi*5*t)
f = rfftfreq(len(x), d=0.01)
print(f[np.argmax(np.abs(rfft(x)))])
```

La señal simulada tiene frecuencia de 5 Hz.

### Resultado

```text
5.0
```

## Para recordar

La frecuencia depende del intervalo entre muestras.
