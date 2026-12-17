---
titulo: expand_dims, newaxis y squeeze
orden: 60
busqueda:
  - expand_dims, newaxis y squeeze
  - transformar un vector en columna y recuperarlo.
plantilla: curso
---

## Explicación

expand_dims o newaxis añaden un eje unitario; squeeze quita ejes de tamaño uno.

## Ejemplo [1] · Transformar un vector en columna y recuperarlo

```python probar
a = np.expand_dims(importes, axis=1)
print(a.shape, importes[:, None].shape, a.squeeze().shape)
```

squeeze no elimina ejes con más de un elemento.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(6, 1) (6, 1) (6,)
```

## Para recordar

squeeze no elimina ejes con más de un elemento.
