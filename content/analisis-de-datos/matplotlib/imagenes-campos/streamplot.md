---
titulo: streamplot
orden: 40
busqueda:
  - streamplot
  - flujo
  - campo vectorial
plantilla: curso
---

## Explicación

`streamplot()` dibuja líneas que siguen un campo vectorial definido sobre una rejilla regular.

## Ejemplo [1] · Representar circulación

```python probar
fig, ax = plt.subplots()
ax.streamplot(g,g,-Y,X,density=.8)
ax.set_aspect('equal')
```

El campo (-Y,X) gira alrededor del origen.

### Resultado

Líneas de flujo circulares en sentido antihorario.

## Para recordar

Los arrays U y V deben coincidir con las dimensiones de la rejilla.
