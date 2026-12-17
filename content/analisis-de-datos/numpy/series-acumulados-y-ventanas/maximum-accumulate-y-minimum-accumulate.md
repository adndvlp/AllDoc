---
titulo: maximum.accumulate y minimum.accumulate
orden: 50
busqueda:
  - maximum.accumulate y minimum.accumulate
  - seguir máximos y mínimos históricos.
plantilla: curso
---

## Explicación

Conservan el máximo o mínimo observado hasta cada posición.

## Ejemplo [1] · Seguir máximos y mínimos históricos

```python probar
print(np.maximum.accumulate(serie))
print(np.minimum.accumulate(serie))
```

No son máximos o mínimos de una ventana de tamaño fijo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 120 120 160 160 200]
[100 100 100 100 100 100]
```

## Para recordar

No son máximos o mínimos de una ventana de tamaño fijo.
