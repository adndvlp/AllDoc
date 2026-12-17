---
titulo: Q-Q plot y probplot
orden: 50
busqueda:
  - probplot
  - qq
  - plot
  - normal
plantilla: curso
---

## Explicación

Compara cuantiles observados con cuantiles teóricos; una relación aproximadamente lineal sugiere compatibilidad con el modelo.

## Ejemplo [1] · Obtener coordenadas y correlación del gráfico

```python probar
coords, ajuste = stats.probplot(canal_a, dist='norm')
print(len(coords[0]), round(ajuste[2], 4))
```

Para dibujar, usa stats.probplot(canal_a, dist='norm', plot=plt) tras importar matplotlib.pyplot as plt.

### Resultado

```text
8 0.9971
```

## Para recordar

Observa desviaciones en colas y centro.
