---
titulo: Histogramas
orden: 10
busqueda:
  - Histogramas
  - Distribución de ingresos
plantilla: curso
---

## Explicación

Un histograma agrupa datos numéricos en intervalos y representa su frecuencia o densidad.

## Ejemplo [1] · Distribución de ingresos

```python probar
sns.histplot(data=ventas, x="ingresos", color="steelblue")
```

Cada barra resume las observaciones de un intervalo.

### Resultado

Histograma de los 16 ingresos.

## Para recordar

Las barras representan rangos de valores, no categorías arbitrarias.
