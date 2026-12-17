---
titulo: median
orden: 20
busqueda:
  - median
  - comparar media y mediana de tickets.
plantilla: curso
---

## Explicación

La mediana es el valor central ordenado; con un número par de datos promedia los dos centrales.

## Ejemplo [1] · Comparar media y mediana de tickets

```python probar
a = np.array([100, 110, 120, 130, 1000])
print(np.mean(a), np.median(a))
```

El importe de 1000 eleva la media a 292, mientras que el valor central permanece en 120.

### Resultado · Ver resultado en NumPy 2.3.5

```text
292.0 120.0
```

## Para recordar

Suele ser menos sensible a valores extremos que mean.
