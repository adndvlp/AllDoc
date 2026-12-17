---
titulo: partition y argpartition
orden: 50
busqueda:
  - partition y argpartition
  - encontrar los tres mayores importes.
plantilla: curso
---

## Explicación

Colocan un elemento en su posición ordenada y separan menores y mayores sin ordenar completamente cada parte.

## Ejemplo [1] · Encontrar los tres mayores importes

```python probar
k = 3
i = np.argpartition(importes, -k)[-k:]
print(np.sort(importes[i])[::-1])
print(np.sort(np.partition(importes, -k)[-k:]))
```

Sirven para top-k; el bloque seleccionado no necesariamente está ordenado.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[400 300 250]
[250 300 400]
```

## Para recordar

Sirven para top-k; el bloque seleccionado no necesariamente está ordenado.
