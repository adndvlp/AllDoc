---
titulo: Leyendas personalizadas
orden: 50
busqueda:
  - handles
  - labels
  - bbox_to_anchor
  - ncols
plantilla: curso
---

## Explicación

`handles` selecciona los objetos de la leyenda; `labels` sus textos; `bbox_to_anchor` ajusta su anclaje.

## Ejemplo [1] · Colocar la leyenda sobre el panel

```python probar
fig, ax = plt.subplots()
a, = ax.plot(meses, ventas)
b, = ax.plot(meses, metas)
ax.legend(handles=[a,b], labels=['Real','Meta'], loc='lower center', bbox_to_anchor=(.5,1), ncols=2)
```

La leyenda queda anclada al centro del borde superior del panel.

### Resultado

Dos entradas en una sola fila, sobre la gráfica.

## Para recordar

El orden de objetos y etiquetas debe coincidir.
