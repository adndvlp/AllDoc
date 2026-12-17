---
titulo: label, limit y theme
orden: 60
busqueda:
  - label, limit y theme
  - Personalizar barras
plantilla: curso
---

## Explicación

Estos métodos cambian etiquetas, límites visibles y parámetros de apariencia en la interfaz Objects.

## Ejemplo [1] · Personalizar barras

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Bar(), so.Agg("sum")).label(x="Canal", y="Ingresos", title="Totales").limit(y=(0, 1300)).theme({"axes.grid": True}).show()
```

Se etiquetan los ejes y se fija el rango vertical.

### Resultado

Dos barras con escala 0–1300 y título Totales.

## Para recordar

Mantén separada la configuración visual del cálculo estadístico.
