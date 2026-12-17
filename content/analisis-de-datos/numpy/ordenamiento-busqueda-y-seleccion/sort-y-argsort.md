---
titulo: sort y argsort
orden: 20
busqueda:
  - sort y argsort
  - ordenar tickets y sus clientes.
plantilla: curso
---

## Explicación

np.sort devuelve una copia ordenada y argsort los índices que producirían ese orden.

## Ejemplo [1] · Ordenar tickets y sus clientes

```python probar
i = np.argsort(importes, kind='stable')
print(np.sort(importes))
print(clientes[i])
```

ndarray.sort modifica el array; para preservar relaciones aplica los mismos índices a todas las columnas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 150 200 250 300 400]
[1 1 3 2 2 3]
```

## Para recordar

ndarray.sort modifica el array; para preservar relaciones aplica los mismos índices a todas las columnas.
