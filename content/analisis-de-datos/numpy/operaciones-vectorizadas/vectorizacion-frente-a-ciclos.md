---
titulo: Vectorización frente a ciclos
orden: 60
busqueda:
  - Vectorización frente a ciclos
  - comparar una transformación de precios.
plantilla: curso
---

## Explicación

Una expresión de array aplica la operación en código de NumPy. np.vectorize es una comodidad para funciones Python, no una garantía de rapidez.

## Ejemplo [1] · Comparar una transformación de precios

```python probar
print([p * 0.9 for p in precios])
print(precios * 0.9)
```

Evita confundir vectorize con una ufunc nativa.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[np.float64(45.0), np.float64(18.0), np.float64(90.0)]
[45. 18. 90.]
```

## Para recordar

Evita confundir vectorize con una ufunc nativa.
