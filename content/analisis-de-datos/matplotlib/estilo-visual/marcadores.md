---
titulo: marker y markersize
orden: 40
busqueda:
  - marker
  - markersize
  - o
  - s
plantilla: curso
---

## Explicación

`marker` elige el símbolo de cada punto de una línea; `markersize` su tamaño en puntos.

## Ejemplo [1] · Marcar las observaciones

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, marker='s', markersize=7)
```

Cada observación tiene un marcador cuadrado.

### Resultado

Seis cuadrados conectados por una línea.

## Para recordar

En `scatter`, `s` representa área en puntos cuadrados, no el mismo tamaño lineal.
