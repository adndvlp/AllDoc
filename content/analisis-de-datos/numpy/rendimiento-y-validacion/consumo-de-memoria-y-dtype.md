---
titulo: Consumo de memoria y dtype
orden: 30
busqueda:
  - Consumo de memoria y dtype
  - comparar almacenamiento con dos dtypes.
plantilla: curso
---

## Explicación

Reducir el ancho del tipo puede ahorrar memoria si mantiene el rango y precisión requeridos.

## Ejemplo [1] · Comparar almacenamiento con dos dtypes

```python probar
a = np.arange(1000, dtype=np.int64)
b = a.astype(np.int32)
print(a.nbytes, b.nbytes, np.array_equal(a, b))
```

Comprueba límites antes de convertir y evita conversiones repetidas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
8000 4000 True
```

## Para recordar

Comprueba límites antes de convertir y evita conversiones repetidas.
