---
titulo: scatterplot
orden: 20
busqueda:
  - scatterplot
  - Comparar pedidos e ingresos por región
plantilla: curso
---

## Explicación

Representa pares de valores como puntos.

## Ejemplo [1] · Comparar pedidos e ingresos por región

```python probar
sns.scatterplot(data=ventas, x="pedidos", y="ingresos", hue="region", alpha=.7)
```

La transparencia facilita ver superposiciones.

### Resultado

Nube de puntos diferenciada por región.

## Para recordar

No demuestra causalidad aunque exista un patrón.
