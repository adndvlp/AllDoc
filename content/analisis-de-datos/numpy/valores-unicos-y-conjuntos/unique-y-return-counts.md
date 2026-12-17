---
titulo: unique y return_counts
orden: 20
busqueda:
  - unique y return_counts
  - contar pedidos por estado.
plantilla: curso
---

## Explicación

unique devuelve valores distintos, por defecto ordenados; return_counts devuelve además sus frecuencias.

## Ejemplo [1] · Contar pedidos por estado

```python probar
valores, cuentas = np.unique(estados, return_counts=True)
print(valores, cuentas)
```

El primer array contiene los estados y el segundo sus frecuencias en el mismo orden.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['cancelled' 'completed'] [2 4]
```

## Para recordar

Los conteos corresponden a los valores únicos en el mismo orden.
