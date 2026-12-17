---
titulo: Arrays NumPy
orden: 20
busqueda:
  - numpy
  - array
  - vectorización
plantilla: curso
---

## Explicación

Los arrays permiten calcular nuevas series mediante operaciones vectorizadas y pasarlas a Matplotlib.

## Ejemplo [1] · Calcular la desviación respecto a la meta

```python probar
fig, ax = plt.subplots()
ax.bar(meses,ventas-metas)
ax.axhline(0,color='gray')
```

La resta calcula la diferencia mes a mes.

### Resultado

Barras de -10, 10, -20, 10, -20 y 20.

## Para recordar

Los arrays x e y de una serie deben tener dimensiones compatibles.
