---
titulo: ndarray y listas
orden: 20
busqueda:
  - ndarray y listas
  - comparar dos formas de multiplicar ventas.
plantilla: curso
---

## Explicación

np.array convierte una colección en un ndarray. Los operadores aritméticos de NumPy actúan elemento a elemento, a diferencia de los de una lista de Python.

## Ejemplo [1] · Comparar dos formas de multiplicar ventas

```python probar
print([10, 20] * 2)
print(np.array([10, 20]) * 2)
```

La primera línea repite los elementos; la segunda multiplica los importes por dos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[10, 20, 10, 20]
[20 40]
```

## Para recordar

Multiplicar una lista la repite; multiplicar un array escala sus elementos.
