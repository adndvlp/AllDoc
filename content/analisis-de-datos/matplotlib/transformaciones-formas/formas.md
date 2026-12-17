---
titulo: Rectangle, Circle, Polygon y add_patch
orden: 30
busqueda:
  - Rectangle
  - Circle
  - Polygon
  - add_patch
  - geometría
plantilla: curso
---

## Explicación

Los objetos de `matplotlib.patches` representan formas; `add_patch()` los añade a un `Axes`.

## Ejemplo [1] · Añadir formas de referencia

```python probar
fig, ax = plt.subplots()
ax.add_patch(Rectangle((0,0),2,1,fill=False))
ax.add_patch(Circle((3,1),.5,fill=False))
ax.add_patch(Polygon([[4,0],[5,0],[4.5,1]],fill=False))
ax.set_xlim(-.5,6)
ax.set_ylim(-.5,2)
ax.set_aspect('equal')
```

Los parámetros definen posición y dimensiones de las formas.

### Resultado

Un rectángulo, un círculo y un triángulo visibles.

## Para recordar

Las coordenadas por defecto se interpretan como datos; usa aspecto igual para círculos sin deformación.
