---
titulo: nonzero y argwhere
orden: 60
busqueda:
  - nonzero y argwhere
  - localizar ventas que superan 300.
plantilla: curso
---

## Explicación

nonzero devuelve una tupla de arrays de índices por eje; argwhere devuelve una fila de coordenadas por coincidencia.

## Ejemplo [1] · Localizar ventas que superan 300

```python probar
m = ventas > 300
print(np.nonzero(m))
print(np.argwhere(m))
```

Usa nonzero para indexar; argwhere para inspeccionar coordenadas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(array([1]), array([3]))
[[1 3]]
```

## Para recordar

Usa nonzero para indexar; argwhere para inspeccionar coordenadas.
