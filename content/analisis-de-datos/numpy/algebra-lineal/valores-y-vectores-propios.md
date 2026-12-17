---
titulo: Valores y vectores propios
orden: 90
busqueda:
  - Valores y vectores propios
  - obtener componentes principales de una matriz simétrica sencilla.
plantilla: curso
---

## Explicación

eig devuelve valores y vectores propios; eigh se especializa en matrices simétricas reales o hermíticas.

## Ejemplo [1] · Obtener componentes principales de una matriz simétrica sencilla

```python probar
a = np.array([[3, 1], [1, 3]])
w, v = np.linalg.eigh(a)
print(w)
print(np.allclose(a @ v, v * w))
```

Los signos de los vectores propios y el orden de algunos resultados pueden variar.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[2. 4.]
True
```

## Para recordar

Los signos de los vectores propios y el orden de algunos resultados pueden variar.
