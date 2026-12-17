---
titulo: einsum
orden: 40
busqueda:
  - einsum
  - calcular un total ponderado por fila.
plantilla: curso
---

## Explicación

Describe contracciones mediante etiquetas de ejes. Las etiquetas omitidas de la salida se suman.

## Ejemplo [1] · Calcular un total ponderado por fila

```python probar
print(np.einsum('ij,j->i', ventas, [1, 2, 3, 4]))
print(np.einsum('ij->j', ventas))
```

ij,j->i expresa un producto matriz-vector.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[2000 2700 1800]
[450 550 650 750]
```

## Para recordar

ij,j->i expresa un producto matriz-vector.
