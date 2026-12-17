---
titulo: Artist, Line2D, Patch y Collection
orden: 40
busqueda:
  - Artist
  - Line2D
  - Patch
  - Collection
  - PathCollection
plantilla: curso
---

## Explicación

`Artist` es la clase base de muchos elementos dibujables. Las líneas son `Line2D`, las formas incluyen `Patch` y los grupos de objetos usan `Collection`.

## Ejemplo [1] · Inspeccionar los tipos de objetos

```python probar
fig, ax = plt.subplots()
linea, = ax.plot(meses,ventas)
barras = ax.bar(meses,ventas,alpha=.2)
puntos = ax.scatter(meses,ventas)
print(type(linea).__name__,type(barras[0]).__name__,type(puntos).__name__)
```

Cada función devuelve un objeto o contenedor específico.

### Resultado

Salida `Line2D Rectangle PathCollection`.

## Para recordar

Los métodos dependen del tipo de objeto devuelto por cada función.
