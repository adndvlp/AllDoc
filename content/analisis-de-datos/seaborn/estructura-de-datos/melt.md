---
titulo: melt
orden: 40
busqueda:
  - melt
  - Convertir ingresos por canal a formato largo
plantilla: curso
---

## Explicación

`melt()` de pandas convierte columnas de medidas en filas con una etiqueta de variable.

## Ejemplo [1] · Convertir ingresos por canal a formato largo

```python probar
largo = diarias.reset_index().melt(id_vars="fecha", var_name="canal", value_name="ingresos")
sns.lineplot(data=largo, x="fecha", y="ingresos", hue="canal")
```

La estructura larga permite mapear el canal a color.

### Resultado

Dos líneas y un DataFrame largo con ocho filas.

## Para recordar

`id_vars` conserva los identificadores; `value_vars` indica las columnas que se transforman.
