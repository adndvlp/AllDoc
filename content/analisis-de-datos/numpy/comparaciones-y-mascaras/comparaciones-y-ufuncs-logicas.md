---
titulo: Comparaciones y ufuncs lógicas
orden: 20
busqueda:
  - Comparaciones y ufuncs lógicas
  - detectar importes superiores a 200.
plantilla: curso
---

## Explicación

Los operadores ==, !=, >, >=, <, <= y funciones equal, greater o less comparan valores.

## Ejemplo [1] · Detectar importes superiores a 200

```python probar
print(importes > 200)
print(np.equal(importes, 200))
print(np.less(importes, 200))
print(np.greater(importes, 200))
```

La respuesta es un array de True y False, no un único booleano.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[False  True False  True  True False]
[False False False False False  True]
[ True False  True False False False]
[False  True False  True  True False]
```

## Para recordar

La respuesta es un array de True y False, no un único booleano.
