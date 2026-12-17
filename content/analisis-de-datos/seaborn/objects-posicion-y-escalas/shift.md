---
titulo: Shift
orden: 70
busqueda:
  - Shift
  - Desplazar una capa de etiquetas
plantilla: curso
---

## Explicación

`Shift` mueve marcas una distancia fija en unidades de la escala correspondiente.

## Ejemplo [1] · Desplazar una capa de etiquetas

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Dot()).add(so.Dash(), so.Agg("mean"), so.Shift(x=.2)).show()
```

Se desplaza la marca que indica la media.

### Resultado

Puntos y dos segmentos de media desplazados lateralmente.

## Para recordar

No modifica el dato almacenado.
