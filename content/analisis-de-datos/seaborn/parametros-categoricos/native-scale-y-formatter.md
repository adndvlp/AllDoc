---
titulo: native_scale y formatter
orden: 50
busqueda:
  - native_scale y formatter
  - Mantener distancias temporales reales
plantilla: curso
---

## Explicación

`native_scale=True` preserva distancias reales en ejes numéricos o de fecha; `formatter` transforma valores usados para agrupar y etiquetar categorías.

## Ejemplo [1] · Mantener distancias temporales reales

```python probar
sns.barplot(data=ventas, x="fecha", y="ingresos", estimator="sum", native_scale=True, errorbar=None, color="steelblue")
```

Las fechas conservan su escala temporal.

### Resultado

Cuatro barras con posiciones de fecha reales.

## Para recordar

Un formatter puede unir categorías que produzcan la misma etiqueta.
