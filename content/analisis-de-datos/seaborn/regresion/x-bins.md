---
titulo: x_bins
orden: 70
busqueda:
  - x_bins
  - Resumir inversión en cuatro grupos
plantilla: curso
---

## Explicación

`x_bins` agrupa X para mostrar estimaciones de Y por intervalos; el ajuste sigue usando los datos originales.

## Ejemplo [1] · Resumir inversión en cuatro grupos

```python probar
sns.regplot(data=ventas, x="inversion", y="ingresos", x_bins=4, ci=None)
```

Los puntos visibles se resumen según los intervalos.

### Resultado

Estimaciones agrupadas y línea de ajuste.

## Para recordar

Los intervalos cambian la representación de puntos, no la regresión ajustada.
