---
titulo: vstack, hstack y column_stack
orden: 40
busqueda:
  - vstack, hstack y column_stack
  - combinar precios y cantidades.
plantilla: curso
---

## Explicación

vstack apila por filas, hstack une horizontalmente según dimensiones y column_stack convierte vectores en columnas.

## Ejemplo [1] · Combinar precios y cantidades

```python probar
print(np.vstack([unidades, precios]))
print(np.hstack([unidades, precios]))
print(np.column_stack([unidades, precios]))
```

Para datos 1D, hstack concatena y column_stack crea una matriz.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[  2   5   3]
 [ 50  20 100]]
[  2   5   3  50  20 100]
[[  2  50]
 [  5  20]
 [  3 100]]
```

## Para recordar

Para datos 1D, hstack concatena y column_stack crea una matriz.
