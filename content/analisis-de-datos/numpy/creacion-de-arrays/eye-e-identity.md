---
titulo: eye e identity
orden: 60
busqueda:
  - eye e identity
  - crear una matriz identidad.
plantilla: curso
---

## Explicación

Crean matrices con unos en una diagonal y ceros fuera de ella.

## Ejemplo [1] · Crear una matriz identidad

```python probar
print(np.eye(3, dtype=int))
print(np.eye(2, 3, k=1, dtype=int))
print(np.identity(2, dtype=int))
```

eye permite una matriz rectangular o desplazar la diagonal; identity es cuadrada.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[1 0 0]
 [0 1 0]
 [0 0 1]]
[[0 1 0]
 [0 0 1]]
[[1 0]
 [0 1]]
```

## Para recordar

eye permite una matriz rectangular o desplazar la diagonal; identity es cuadrada.
