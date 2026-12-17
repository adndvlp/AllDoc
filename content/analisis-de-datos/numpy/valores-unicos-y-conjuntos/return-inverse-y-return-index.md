---
titulo: return_inverse y return_index
orden: 30
busqueda:
  - return_inverse y return_index
  - codificar y reconstruir categorías.
plantilla: curso
---

## Explicación

return_inverse permite reconstruir el array original a partir de los únicos; return_index indica la primera posición de cada valor.

## Ejemplo [1] · Codificar y reconstruir categorías

```python probar
u, idx, inv = np.unique(estados, return_index=True, return_inverse=True)
print(u, idx, inv)
print(u[inv])
```

Los índices devueltos se alinean con los valores únicos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['cancelled' 'completed'] [1 0] [1 0 1 1 1 0]
['completed' 'cancelled' 'completed' 'completed' 'completed' 'cancelled']
```

## Para recordar

Los índices devueltos se alinean con los valores únicos.
