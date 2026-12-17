---
titulo: "Objects API: transformaciones estadísticas"
orden: 10
busqueda:
  - "Objects API: transformaciones estadísticas"
  - Sumar por canal
plantilla: curso
---

## Explicación

Las transformaciones estadísticas de Objects convierten observaciones en resúmenes antes de dibujarlas.

## Ejemplo [1] · Sumar por canal

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Bar(), so.Agg("sum")).show()
```

Agg calcula la suma para cada canal.

### Resultado

Dos barras: Online 1120, Tienda 960.

## Para recordar

Se pasan instancias como `so.Agg()` dentro de `add()`.
