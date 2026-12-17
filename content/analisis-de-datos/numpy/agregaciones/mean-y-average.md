---
titulo: mean y average
orden: 30
busqueda:
  - mean y average
  - calcular ticket promedio y precio ponderado.
plantilla: curso
---

## Explicación

mean obtiene la media aritmética; average permite pesos explícitos.

## Ejemplo [1] · Calcular ticket promedio y precio ponderado

```python probar
print(np.mean(importes))
print(np.average(precios, weights=unidades).round(2))
```

El ticket promedio da el mismo peso a cada pedido; el precio ponderado da más peso a los productos con más unidades.

### Resultado · Ver resultado en NumPy 2.3.5

```text
233.33333333333334
50.0
```

## Para recordar

El promedio ponderado divide la suma de valores por pesos entre la suma de pesos.
