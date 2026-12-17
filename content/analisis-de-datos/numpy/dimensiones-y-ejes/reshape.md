---
titulo: reshape
orden: 40
busqueda:
  - reshape
  - distribuir 12 periodos en tres filas.
plantilla: curso
---

## Explicación

Cambia la forma sin cambiar el número de elementos. -1 infiere el tamaño de un eje.

## Ejemplo [1] · Distribuir 12 periodos en tres filas

```python probar
print(np.arange(1, 13).reshape(3, -1))
```

reshape puede devolver una vista o una copia según la disposición.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[ 1  2  3  4]
 [ 5  6  7  8]
 [ 9 10 11 12]]
```

## Para recordar

reshape puede devolver una vista o una copia según la disposición.
