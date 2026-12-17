---
titulo: zorder
orden: 70
busqueda:
  - zorder
  - capas
  - superposición
plantilla: curso
---

## Explicación

`zorder` determina el orden de superposición de los elementos; los valores mayores se dibujan encima.

## Ejemplo [1] · Poner puntos encima de una línea

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, zorder=1)
ax.scatter(meses, ventas, zorder=3)
```

Los puntos se dibujan sobre la línea.

### Resultado

Seis marcadores visibles encima de la línea.

## Para recordar

Ajusta las capas si una referencia oculta los datos.
