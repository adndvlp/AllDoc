---
titulo: outer
orden: 30
busqueda:
  - outer
  - simular ingresos con todos los precios y volúmenes.
plantilla: curso
---

## Explicación

El método outer de una ufunc combina cada elemento de un array con cada elemento del otro.

## Ejemplo [1] · Simular ingresos con todos los precios y volúmenes

```python probar
print(np.multiply.outer([10, 20], [100, 200, 300]))
```

En vectores, el resultado tiene una fila por valor del primero y una columna por valor del segundo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[1000 2000 3000]
 [2000 4000 6000]]
```

## Para recordar

En vectores, el resultado tiene una fila por valor del primero y una columna por valor del segundo.
