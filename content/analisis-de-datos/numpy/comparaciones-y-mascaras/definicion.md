---
titulo: Comparaciones y máscaras
orden: 10
busqueda:
  - Comparaciones y máscaras
  - detectar importes superiores a 200
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Las comparaciones elemento a elemento producen arrays booleanos. Una máscara selecciona los elementos donde la condición es True.

## Ejemplo [1] · Detectar importes superiores a 200

```python probar
print(importes > 200)
print(np.equal(importes, 200))
print(np.less(importes, 200))
print(np.greater(importes, 200))
```

La máscara debe tener una forma compatible con el eje seleccionado.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[False  True False  True  True False]
[False False False False False  True]
[ True False  True False False False]
[False  True False  True  True False]
```

## Para recordar

La máscara debe tener una forma compatible con el eje seleccionado.
