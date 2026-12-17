---
titulo: add y capas
orden: 30
busqueda:
  - add y capas
  - Mostrar puntos y tendencia
plantilla: curso
---

## Explicación

`add()` añade una marca con cero o más transformaciones; varias llamadas superponen capas.

## Ejemplo [1] · Mostrar puntos y tendencia

```python probar
so.Plot(ventas, x="inversion", y="ingresos").add(so.Dot()).add(so.Line(), so.PolyFit(order=1)).show()
```

Una capa muestra datos y la otra un ajuste lineal.

### Resultado

Puntos y recta de tendencia.

## Para recordar

Una capa puede tener su propio dataset o variables.
