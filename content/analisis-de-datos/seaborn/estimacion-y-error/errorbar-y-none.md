---
titulo: errorbar y None
orden: 30
busqueda:
  - errorbar y None
  - Mostrar solo la estimación
plantilla: curso
---

## Explicación

`errorbar` indica el método de intervalo; `None` lo desactiva.

## Ejemplo [1] · Mostrar solo la estimación

```python probar
sns.pointplot(data=ventas, x="canal", y="ingresos", errorbar=None)
```

Se eliminan los intervalos visuales.

### Resultado

Dos puntos correspondientes a las medias.

## Para recordar

No confundas ausencia de barras de error con ausencia de variabilidad.
