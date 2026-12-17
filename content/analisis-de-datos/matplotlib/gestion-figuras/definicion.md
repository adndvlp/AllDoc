---
titulo: Gestión y modificación de figuras
orden: 10
busqueda:
  - gca
  - gcf
  - clf
  - cla
  - Artist
plantilla: curso
---

## Explicación

Matplotlib permite acceder a figuras activas, limpiar contenido y modificar objetos después de crearlos.

## Ejemplo [1] · Modificar una línea existente

```python probar
fig, ax = plt.subplots()
linea, = ax.plot(meses,ventas)
linea.set_ydata(metas)
ax.relim()
ax.autoscale_view()
```

La serie se modifica sin crear otra línea.

### Resultado

Una única línea con valores de la meta.

## Para recordar

Conserva referencias explícitas cuando trabajes con varias figuras.
