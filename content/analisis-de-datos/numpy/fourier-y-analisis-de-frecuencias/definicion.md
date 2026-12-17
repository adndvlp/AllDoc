---
titulo: Fourier y análisis de frecuencias
orden: 10
busqueda:
  - Fourier y análisis de frecuencias
  - transformar y reconstruir un patrón periódico
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

np.fft transforma una secuencia de muestras en componentes de frecuencia. Se usa para identificar periodicidad en señales regularmente espaciadas.

## Ejemplo [1] · Transformar y reconstruir un patrón periódico

```python probar
a = np.array([0, 1, 0, -1])
f = np.fft.fft(a)
print(np.abs(f).round(3))
print(np.fft.ifft(f).real.round(3))
```

La frecuencia se interpreta según la unidad y separación de las muestras.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0. 2. 0. 2.]
[ 0.  1.  0. -1.]
```

## Para recordar

La frecuencia se interpreta según la unidad y separación de las muestras.
