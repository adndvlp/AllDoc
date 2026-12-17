---
titulo: keepdims
orden: 30
busqueda:
  - keepdims
  - calcular participación de cada trimestre en su sucursal.
plantilla: curso
---

## Explicación

Conserva los ejes reducidos con longitud uno, lo que ayuda a operaciones posteriores con broadcasting.

## Ejemplo [1] · Calcular participación de cada trimestre en su sucursal

```python probar
totales = ventas.sum(axis=1, keepdims=True)
print(totales.shape)
print((ventas / totales).round(3))
```

keepdims=True no conserva todos los elementos, solo el número de dimensiones.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(3, 1)
[[0.143 0.214 0.286 0.357]
 [0.158 0.211 0.263 0.368]
 [0.267 0.267 0.267 0.2  ]]
```

## Para recordar

keepdims=True no conserva todos los elementos, solo el número de dimensiones.
