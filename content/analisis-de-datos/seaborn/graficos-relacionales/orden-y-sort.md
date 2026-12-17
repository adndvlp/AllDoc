---
titulo: Orden y sort
orden: 40
busqueda:
  - Orden y sort
  - Conectar fechas en orden
plantilla: curso
---

## Explicación

`lineplot` ordena los valores de X por defecto; `sort=False` conserva el orden de entrada dentro de las series.

## Ejemplo [1] · Conectar fechas en orden

```python probar
sns.lineplot(data=ventas, x="fecha", y="ingresos", hue="canal", sort=True, errorbar=None)
```

El orden de fecha define la evolución.

### Resultado

Dos series cronológicas.

## Para recordar

Para una serie temporal convierte las fechas al tipo adecuado.
