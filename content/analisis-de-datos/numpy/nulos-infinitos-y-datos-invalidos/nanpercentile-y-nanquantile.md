---
titulo: nanpercentile y nanquantile
orden: 60
busqueda:
  - nanpercentile y nanquantile
  - calcular cuartiles con faltantes.
plantilla: curso
---

## Explicación

Calculan puntos de corte ignorando NaN.

## Ejemplo [1] · Calcular cuartiles con faltantes

```python probar
print(np.nanpercentile(faltantes, [25, 50, 75]))
print(np.nanquantile(faltantes, [0.25, 0.5, 0.75]))
```

Si no quedan datos válidos, no hay cuantil definido.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150. 200. 250.]
[150. 200. 250.]
```

## Para recordar

Si no quedan datos válidos, no hay cuantil definido.
