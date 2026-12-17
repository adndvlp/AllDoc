---
titulo: estimator
orden: 20
busqueda:
  - estimator
  - Comparar ingresos totales
plantilla: curso
---

## Explicación

Determina la función que resume las observaciones de un grupo.

## Ejemplo [1] · Comparar ingresos totales

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", estimator="sum", errorbar=None, color="steelblue")
```

Las barras representan sumas y no promedios.

### Resultado

Online 1120; Tienda 960.

## Para recordar

`barplot` usa media por defecto; puedes pedir suma o mediana.
