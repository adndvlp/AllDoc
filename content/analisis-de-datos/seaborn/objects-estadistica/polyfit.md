---
titulo: PolyFit
orden: 60
busqueda:
  - PolyFit
  - Añadir tendencia a una dispersión
plantilla: curso
---

## Explicación

`PolyFit` ajusta un polinomio y genera valores predichos para representarlo.

## Ejemplo [1] · Añadir tendencia a una dispersión

```python probar
so.Plot(ventas, x="inversion", y="ingresos").add(so.Dot()).add(so.Line(), so.PolyFit(order=1)).show()
```

La curva procede de un ajuste, no de unir observaciones.

### Resultado

Recta superpuesta a los puntos.

## Para recordar

`order=1` ajusta una recta.
