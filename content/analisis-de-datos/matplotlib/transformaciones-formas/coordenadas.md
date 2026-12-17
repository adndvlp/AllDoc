---
titulo: transData, transAxes y transFigure
orden: 20
busqueda:
  - transData
  - transAxes
  - transFigure
  - coordenadas
plantilla: curso
---

## Explicación

`transData` interpreta valores de datos; `transAxes` usa fracciones del panel; `transFigure` usa fracciones de la figura.

## Ejemplo [1] · Comparar tres sistemas

```python probar
fig, ax = plt.subplots()
ax.plot([0,1,2],[10,20,30])
ax.text(1,20,'Dato',transform=ax.transData)
ax.text(.02,.9,'Panel',transform=ax.transAxes)
fig.text(.02,.02,'Figura',transform=fig.transFigure)
```

Cada texto usa un sistema de referencia diferente.

### Resultado

Texto sobre el punto central, dentro del panel y en la esquina de la figura.

## Para recordar

Un texto en coordenadas relativas permanece en esa zona aunque cambien los límites de datos.
