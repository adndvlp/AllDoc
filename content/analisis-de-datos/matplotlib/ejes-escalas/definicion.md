---
titulo: Ejes, límites y escalas
orden: 10
busqueda:
  - ejes
  - límites
  - escala
  - axis
plantilla: curso
---

## Explicación

Los ejes traducen valores a posiciones. Sus límites, escalas y proporciones determinan cómo se interpreta la gráfica.

## Ejemplo [1] · Fijar un rango comparable

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region)
ax.set_ylim(0, 300)
```

Las barras comparten una escala de 0 a 300.

### Resultado

Tres barras con base cero y máximo del eje en 300.

## Para recordar

Modificar la escala no modifica el dataset.
