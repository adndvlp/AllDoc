---
titulo: Agrupar mediante códigos
orden: 70
busqueda:
  - Agrupar mediante códigos
  - calcular ventas y ticket promedio por estado.
plantilla: curso
---

## Explicación

Combina unique con return_inverse y bincount para resumir categorías sin un ciclo explícito.

## Ejemplo [1] · Calcular ventas y ticket promedio por estado

```python probar
u, i = np.unique(estados, return_inverse=True)
t = np.bincount(i, weights=importes)
n = np.bincount(i)
print(u, t, n, (t / n).round(2))
```

Para tablas heterogéneas, joins o agrupaciones complejas suele convenir pandas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['cancelled' 'completed'] [450. 950.] [2 4] [225.  237.5]
```

## Para recordar

Para tablas heterogéneas, joins o agrupaciones complejas suele convenir pandas.
