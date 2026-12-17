---
titulo: Bootstrap
orden: 90
busqueda:
  - Bootstrap
  - estimar intervalo percentil de la media de tickets.
plantilla: curso
---

## Explicación

Bootstrap estima variabilidad de una estadística mediante remuestreo con reemplazo de observaciones.

## Ejemplo [1] · Estimar intervalo percentil de la media de tickets

```python probar
r = np.random.default_rng(42)
muestras = r.choice(importes, size=(2000, importes.size), replace=True)
print(np.percentile(muestras.mean(axis=1), [2.5, 97.5]).round(2))
```

Una muestra bootstrap suele tener el mismo tamaño que la original; requiere observaciones representativas y supuestos de independencia apropiados.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[158.33 316.67]
```

## Para recordar

Una muestra bootstrap suele tener el mismo tamaño que la original; requiere observaciones representativas y supuestos de independencia apropiados.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.
