---
titulo: Figure, Axes y Axis
orden: 20
busqueda:
  - figure
  - axes
  - axis
  - lienzo
  - eje
plantilla: curso
---

## Explicación

`Figure` es el lienzo completo; `Axes` es la región de dibujo y `Axis` administra la escala y las marcas de cada eje.

## Ejemplo [1] · Identificar los componentes

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
print(type(fig).__name__, type(ax).__name__, type(ax.xaxis).__name__)
```

`ax.xaxis` es el eje horizontal, no toda la gráfica.

### Resultado

Una línea y salida `Figure Axes XAxis` (el nombre concreto de Axes puede variar según versión).

## Para recordar

Una figura puede tener varios `Axes`; cada `Axes` cartesiano normalmente tiene `xaxis` y `yaxis`.
