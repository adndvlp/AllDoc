---
titulo: scale y tipos de escala
orden: 50
busqueda:
  - scale y tipos de escala
  - Fijar la escala de color
plantilla: curso
---

## Explicación

`Nominal` representa categorías, `Continuous` valores numéricos, `Temporal` fechas y `Boolean` valores lógicos.

## Ejemplo [1] · Fijar la escala de color

```python probar
so.Plot(ventas, x="inversion", y="ingresos", color="canal").add(so.Dot()).scale(color=so.Nominal(values={"Online":"#2878B5", "Tienda":"#E69F00"})).show()
```

Se asignan colores por nombre de categoría.

### Resultado

Dos colores estables.

## Para recordar

La escala controla el mapeo, no transforma el DataFrame original.
