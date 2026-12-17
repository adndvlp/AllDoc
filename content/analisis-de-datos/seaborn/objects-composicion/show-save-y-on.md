---
titulo: show, save y on
orden: 40
busqueda:
  - show, save y on
  - Exportar gráfico declarativo
plantilla: curso
---

## Explicación

`show()` muestra el gráfico; `save()` lo exporta; `on()` dirige el dibujo a un objeto de Matplotlib compatible.

## Ejemplo [1] · Exportar gráfico declarativo

```python probar
p = so.Plot(ventas, x="canal", y="ingresos").add(so.Bar(), so.Agg("sum"))
p.save("totales-objects.png", dpi=150)
p.show()
```

Se reutiliza la misma especificación para mostrar y exportar.

### Resultado

Archivo PNG y gráfico de dos barras.

## Para recordar

Objects no devuelve un Axes del mismo modo que scatterplot.
