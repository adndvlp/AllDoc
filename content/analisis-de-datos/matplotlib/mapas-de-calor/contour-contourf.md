---
titulo: contour y contourf
orden: 50
busqueda:
  - contour
  - contourf
  - curvas de nivel
plantilla: curso
---

## Explicación

`contour()` dibuja líneas de igual valor; `contourf()` rellena las bandas entre niveles.

## Ejemplo [1] · Dibujar niveles de intensidad

```python probar
fig, ax = plt.subplots()
ax.contour(X, Y, Z, levels=[1, 2, 3])
```

Cada línea une posiciones con igual intensidad.

### Resultado

Curvas para tres niveles de la superficie `Z`.

## Ejemplo [2] · Rellenar intervalos de intensidad

```python probar
fig, ax = plt.subplots()
p = ax.contourf(X, Y, Z, levels=[0, 1, 2, 3, 4, 8])
fig.colorbar(p, ax=ax)
```

Las bandas representan intervalos de z.

### Resultado

Regiones coloreadas entre los niveles indicados.

## Para recordar

Los niveles son valores de la variable z, no coordenadas x o y.
