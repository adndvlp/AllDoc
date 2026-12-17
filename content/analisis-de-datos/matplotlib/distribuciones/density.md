---
titulo: density
orden: 30
busqueda:
  - density
  - densidad
  - histograma normalizado
plantilla: curso
---

## Explicación

`density=True` normaliza el histograma para que el área total de las barras sea 1.

## Ejemplo [1] · Comparar una distribución normalizada

```python probar
fig, ax = plt.subplots()
n, bordes, _ = ax.hist(importes, bins=[0, 50, 100, 150], density=True)
print(round(np.sum(n*np.diff(bordes)), 2))
```

Multiplica cada altura por su anchura para obtener su área.

### Resultado

Salida `1.0`.

## Para recordar

La altura no es necesariamente una proporción; depende de la anchura del intervalo.
