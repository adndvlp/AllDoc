---
titulo: Plot y propiedades
orden: 20
busqueda:
  - Plot y propiedades
  - Colorear puntos por canal
plantilla: curso
---

## Explicación

`Plot` asigna variables a propiedades como `x`, `y`, `color` y `pointsize`.

## Ejemplo [1] · Colorear puntos por canal

```python probar
so.Plot(ventas, x="inversion", y="ingresos", color="canal").add(so.Dot()).show()
```

Cada canal recibe un color.

### Resultado

Dispersión con leyenda de canal.

## Para recordar

En Objects el mapeo de color se llama `color`, no `hue`.
