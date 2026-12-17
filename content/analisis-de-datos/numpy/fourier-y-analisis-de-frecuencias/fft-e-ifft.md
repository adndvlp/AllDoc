---
titulo: fft e ifft
orden: 20
busqueda:
  - fft e ifft
  - transformar y reconstruir un patrón periódico.
plantilla: curso
---

## Explicación

fft calcula la transformada discreta de Fourier; ifft reconstruye las muestras desde sus coeficientes.

## Ejemplo [1] · Transformar y reconstruir un patrón periódico

```python probar
a = np.array([0, 1, 0, -1])
f = np.fft.fft(a)
print(np.abs(f).round(3))
print(np.fft.ifft(f).real.round(3))
```

Los coeficientes suelen ser complejos, aunque los datos originales sean reales.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0. 2. 0. 2.]
[ 0.  1.  0. -1.]
```

## Para recordar

Los coeficientes suelen ser complejos, aunque los datos originales sean reales.
