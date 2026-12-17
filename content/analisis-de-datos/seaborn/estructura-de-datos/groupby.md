---
titulo: groupby
orden: 60
busqueda:
  - groupby
  - Calcular totales por fecha
plantilla: curso
---

## Explicación

`groupby()` de pandas permite preparar métricas antes de dibujar.

## Ejemplo [1] · Calcular totales por fecha

```python probar
totales = ventas.groupby("fecha", as_index=False)["ingresos"].sum()
sns.lineplot(data=totales, x="fecha", y="ingresos", marker="o")
```

Cada fecha queda representada por un total calculado previamente.

### Resultado

Cuatro puntos: 400, 480, 560 y 640.

## Para recordar

Agrega primero si tu pregunta necesita una unidad distinta a la fila original.
