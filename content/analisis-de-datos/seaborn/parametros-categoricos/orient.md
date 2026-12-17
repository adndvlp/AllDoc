---
titulo: orient
orden: 60
busqueda:
  - orient
  - Comparar ingresos por volumen de pedidos
plantilla: curso
---

## Explicación

`orient` indica la orientación o el eje categórico de funciones compatibles.

## Ejemplo [1] · Comparar ingresos por volumen de pedidos

```python probar
sns.barplot(data=ventas, x="pedidos", y="ingresos", orient="x", errorbar=None, color="steelblue")
```

Los valores de pedidos se tratan como niveles del eje X.

### Resultado

Una barra de ingreso medio por volumen observado.

## Para recordar

Útil cuando ambas variables son numéricas y no se puede inferir la orientación deseada.
