---
titulo: Overflow y underflow
orden: 20
busqueda:
  - Overflow y underflow
  - observar límites de representación.
plantilla: curso
---

## Explicación

Overflow ocurre al superar el rango del tipo; underflow flotante ocurre cuando un resultado es demasiado pequeño para conservar precisión o se redondea a cero.

## Ejemplo [1] · Observar límites de representación

```python probar
a = np.array([127], dtype=np.int8)
print(a + np.int8(1))
print(np.exp(-1000.0))
```

Un entero de ancho fijo puede desbordarse sin aviso en operaciones de array.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[-128]
0.0
```

## Para recordar

Un entero de ancho fijo puede desbordarse sin aviso en operaciones de array.
