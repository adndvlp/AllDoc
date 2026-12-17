---
titulo: edgecolor, facecolor y hatch
orden: 60
busqueda:
  - edgecolor
  - facecolor
  - hatch
  - tramas
plantilla: curso
---

## Explicación

`facecolor` colorea el interior, `edgecolor` el contorno y `hatch` añade un patrón a formas compatibles.

## Ejemplo [1] · Resaltar el contorno de las barras

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region, facecolor='white', edgecolor='black', hatch='//')
```

El patrón diagonal rellena cada barra.

### Resultado

Tres barras blancas con contornos y rayas negras.

## Para recordar

Las tramas ayudan a distinguir categorías sin depender del color.
