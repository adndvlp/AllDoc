---
titulo: Espectro de señal real
orden: 30
busqueda:
  - rfft
  - rfftfreq
  - frecuencia
  - dominante
plantilla: curso
---

## Explicación

rfft conserva las frecuencias no negativas de una señal real; rfftfreq proporciona sus etiquetas.

## Ejemplo [1] · Detectar periodicidad semanal

```python probar
from scipy.fft import rfft, rfftfreq
x = 10+np.sin(2*np.pi*np.arange(28)/7)
f = rfftfreq(len(x), d=1)
i = np.argmax(np.abs(rfft(x-x.mean())))
print(round(1/f[i], 2))
```

Se expresa el periodo en días.

### Resultado

```text
7.0
```

## Para recordar

Quita la media si solo interesan ciclos no constantes.
