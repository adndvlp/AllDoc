---
titulo: Barras horizontales y orden
orden: 60
busqueda:
  - Barras horizontales y orden
  - Mostrar canales en un orden fijo
plantilla: curso
---

## Explicación

El intercambio de `x` e `y` cambia la orientación; `order` fija el orden de categorías.

## Ejemplo [1] · Mostrar canales en un orden fijo

```python probar
sns.barplot(data=ventas, y="canal", x="ingresos", order=["Tienda", "Online"], estimator="sum", errorbar=None, color="steelblue")
```

La lista define el orden de las categorías.

### Resultado

Dos barras horizontales: Tienda 960 y Online 1120.

## Para recordar

Ordena según el objetivo, no necesariamente alfabéticamente.
