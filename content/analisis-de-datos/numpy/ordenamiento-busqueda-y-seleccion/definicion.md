---
titulo: Ordenamiento, búsqueda y selección
orden: 10
busqueda:
  - Ordenamiento, búsqueda y selección
  - ordenar tickets y sus clientes
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Las operaciones de ordenamiento devuelven valores o índices que permiten reorganizar otros arrays relacionados.

## Ejemplo [1] · Ordenar tickets y sus clientes

```python probar
i = np.argsort(importes, kind='stable')
print(np.sort(importes))
print(clientes[i])
```

sort ordena valores; argsort devuelve posiciones.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 150 200 250 300 400]
[1 1 3 2 2 3]
```

## Para recordar

sort ordena valores; argsort devuelve posiciones.
