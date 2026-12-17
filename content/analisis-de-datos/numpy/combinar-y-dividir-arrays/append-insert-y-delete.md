---
titulo: append, insert y delete
orden: 70
busqueda:
  - append, insert y delete
  - modificar una serie sin alterar la fuente.
plantilla: curso
---

## Explicación

Devuelven un nuevo array con elementos añadidos, insertados o eliminados.

## Ejemplo [1] · Modificar una serie sin alterar la fuente

```python probar
print(np.append(importes, 800))
print(np.insert(importes, 1, 50))
print(np.delete(importes, [0, 2]))
```

No modifican el original; omitir axis en estas funciones puede aplanar los datos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 250 150 400 300 200 800]
[100  50 250 150 400 300 200]
[250 400 300 200]
```

## Para recordar

No modifican el original; omitir axis en estas funciones puede aplanar los datos.
