---
titulo: rfft y rfftfreq
orden: 30
busqueda:
  - rfft y rfftfreq
  - detectar una periodicidad de cuatro días.
plantilla: curso
---

## Explicación

rfft calcula solo las frecuencias no negativas necesarias para una señal real; rfftfreq indica sus frecuencias físicas.

## Ejemplo [1] · Detectar una periodicidad de cuatro días

```python probar
t = np.arange(16)
a = np.sin(2 * np.pi * t / 4)
f = np.fft.rfftfreq(a.size, d=1)
print(f[np.argmax(np.abs(np.fft.rfft(a)))])
```

La magnitud no equivale directamente a amplitud sin una normalización adecuada.

### Resultado · Ver resultado en NumPy 2.3.5

```text
0.25
```

## Para recordar

La magnitud no equivale directamente a amplitud sin una normalización adecuada.
