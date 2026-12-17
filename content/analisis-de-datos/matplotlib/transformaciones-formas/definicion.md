---
titulo: Transformaciones y formas
orden: 10
busqueda:
  - transData
  - transAxes
  - transFigure
  - patch
plantilla: curso
---

## Explicación

Una transformación indica en qué sistema de coordenadas se interpreta una posición. Las formas se añaden al panel como objetos.

## Ejemplo [1] · Colocar una nota fija en un panel

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
ax.text(.02,.95,'Reporte',transform=ax.transAxes,va='top')
```

En coordenadas de Axes, (0,0) es abajo a la izquierda y (1,1) arriba a la derecha.

### Resultado

Texto en la esquina superior izquierda del área de dibujo.

## Para recordar

Elige coordenadas de datos para valores y relativas para elementos fijos de presentación.
