---
titulo: formatter
orden: 70
busqueda:
  - formatter
  - Agrupar las fechas en un solo mes
plantilla: curso
---

## Explicación

`formatter` convierte valores en etiquetas categóricas y también interviene en la agrupación.

## Ejemplo [1] · Agrupar las fechas en un solo mes

```python probar
sns.barplot(data=ventas, x="fecha", y="ingresos", formatter=lambda d: d.strftime("%Y-%m"), estimator="sum", errorbar=None, color="steelblue")
```

Todas las fechas de septiembre se asignan a una categoría.

### Resultado

Una barra de 2080.

## Para recordar

Si dos valores producen la misma etiqueta, se agrupan.
