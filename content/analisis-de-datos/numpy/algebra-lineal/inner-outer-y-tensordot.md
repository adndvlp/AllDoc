---
titulo: inner, outer y tensordot
orden: 30
busqueda:
  - inner, outer y tensordot
  - comparar productos de vectores y contracción.
plantilla: curso
---

## Explicación

inner combina últimos ejes, outer combina pares de elementos aplanados y tensordot contrae los ejes indicados.

## Ejemplo [1] · Comparar productos de vectores y contracción

```python probar
a = np.array([1, 2])
b = np.array([10, 20])
print(np.inner(a, b))
print(np.outer(a, b))
print(np.tensordot(a, b, axes=1))
```

Especifica qué dimensiones se multiplican y suman.

### Resultado · Ver resultado en NumPy 2.3.5

```text
50
[[10 20]
 [20 40]]
50
```

## Para recordar

Especifica qué dimensiones se multiplican y suman.
