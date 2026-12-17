---
titulo: union1d e intersect1d
orden: 60
busqueda:
  - union1d e intersect1d
  - comparar clientes de dos periodos.
plantilla: curso
---

## Explicación

union1d reúne valores únicos; intersect1d conserva los valores compartidos.

## Ejemplo [1] · Comparar clientes de dos periodos

```python probar
print(np.union1d([1, 2, 3], [2, 4]))
print(np.intersect1d([1, 2, 3], [2, 4]))
```

Los resultados se devuelven ordenados y sin duplicados.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 2 3 4]
[2]
```

## Para recordar

Los resultados se devuelven ordenados y sin duplicados.
