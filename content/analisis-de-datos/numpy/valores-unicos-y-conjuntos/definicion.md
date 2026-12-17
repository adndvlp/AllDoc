---
titulo: Valores únicos y conjuntos
orden: 10
busqueda:
  - Valores únicos y conjuntos
  - contar pedidos por estado
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

NumPy puede obtener valores únicos, contar apariciones y comparar pertenencia entre colecciones.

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

Los conjuntos ignoran la multiplicidad; no sustituyen un join relacional.
