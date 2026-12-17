---
titulo: distplot y sus reemplazos
orden: 30
busqueda:
  - distplot y sus reemplazos
  - Reemplazar distplot
plantilla: curso
---

## Explicación

`distplot()` está obsoleto; histplot, kdeplot y displot son las alternativas actuales.

## Ejemplo [1] · Reemplazar distplot

```python probar
sns.histplot(data=ventas, x="ingresos", kde=True, color="steelblue")
```

Se conserva la combinación de histograma y densidad.

### Resultado

Barras y curva suavizada.

## Para recordar

Elige según la representación estadística que necesites.
