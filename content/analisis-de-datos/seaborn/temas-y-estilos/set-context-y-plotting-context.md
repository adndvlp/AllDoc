---
titulo: set_context y plotting_context
orden: 30
busqueda:
  - set_context y plotting_context
  - Aumentar tamaños para una exposición
plantilla: curso
---

## Explicación

Cambian tamaños de líneas, texto y otros elementos según el medio de presentación.

## Ejemplo [1] · Aumentar tamaños para una exposición

```python probar
with sns.plotting_context("talk", font_scale=1.1):
    sns.countplot(data=ventas, x="canal", color="steelblue")
```

El cambio es temporal y aumenta legibilidad.

### Resultado

Gráfico con etiquetas y elementos de mayor tamaño.

## Para recordar

`paper`, `notebook`, `talk` y `poster` escalan la presentación.
