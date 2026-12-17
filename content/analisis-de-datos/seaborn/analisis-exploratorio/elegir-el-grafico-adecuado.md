---
titulo: Elegir el gráfico adecuado
orden: 20
busqueda:
  - Elegir el gráfico adecuado
  - Comparar facturación regional
plantilla: curso
---

## Explicación

Usa líneas para evolución, barras para comparaciones, histogramas o cajas para distribuciones y dispersión para relaciones.

## Ejemplo [1] · Comparar facturación regional

```python probar
sns.barplot(data=ventas, x="region", y="ingresos", estimator="sum", errorbar=None, color="steelblue")
```

La pregunta requiere totales por categoría, no promedios.

### Resultado

Norte 960 y Sur 1120.

## Para recordar

El tipo de dato y la pregunta determinan la visualización.
