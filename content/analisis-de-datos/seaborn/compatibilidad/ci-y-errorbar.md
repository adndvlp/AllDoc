---
titulo: ci y errorbar
orden: 20
busqueda:
  - ci y errorbar
  - Desactivar intervalos en la API actual
plantilla: curso
---

## Explicación

Desde 0.12 las funciones de estimación como barplot y lineplot utilizan `errorbar` en lugar de `ci`; regplot conserva `ci`.

## Ejemplo [1] · Desactivar intervalos en la API actual

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", errorbar=None, color="steelblue")
```

Sustituye el uso anterior `ci=None` en barplot.

### Resultado

Barras sin intervalos.

## Para recordar

No hagas un reemplazo automático en todas las funciones.
