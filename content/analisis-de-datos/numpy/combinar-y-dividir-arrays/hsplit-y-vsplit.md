---
titulo: hsplit y vsplit
orden: 60
busqueda:
  - hsplit y vsplit
  - separar sucursales y trimestres.
plantilla: curso
---

## Explicación

hsplit divide una matriz horizontalmente por columnas; vsplit verticalmente por filas.

## Ejemplo [1] · Separar sucursales y trimestres

```python probar
print([a.shape for a in np.hsplit(ventas, 2)])
print([a.shape for a in np.vsplit(ventas, 3)])
```

Son atajos para split con los ejes habituales de una matriz.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[(3, 2), (3, 2)]
[(1, 4), (1, 4), (1, 4)]
```

## Para recordar

Son atajos para split con los ejes habituales de una matriz.
