---
titulo: bincount
orden: 40
busqueda:
  - bincount
  - contar y sumar ventas por sucursal codificada.
plantilla: curso
---

## Explicación

Cuenta apariciones de enteros no negativos y puede sumar pesos por código.

## Ejemplo [1] · Contar y sumar ventas por sucursal codificada

```python probar
print(np.bincount(codigos, minlength=3))
print(np.bincount(codigos, weights=importes, minlength=3))
```

minlength asegura espacio para códigos que no aparecen.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[2 2 2]
[250. 550. 600.]
```

## Para recordar

minlength asegura espacio para códigos que no aparecen.
