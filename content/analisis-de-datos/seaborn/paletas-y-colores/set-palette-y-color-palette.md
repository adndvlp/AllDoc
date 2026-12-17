---
titulo: set_palette y color_palette
orden: 20
busqueda:
  - set_palette y color_palette
  - Aplicar una paleta temporal
plantilla: curso
---

## Explicación

`set_palette` modifica la paleta activa; `color_palette` devuelve colores o un mapa de color según la opción.

## Ejemplo [1] · Aplicar una paleta temporal

```python probar
with sns.color_palette("colorblind"):
    sns.scatterplot(data=ventas, x="pedidos", y="ingresos", hue="canal")
```

Se eligen colores diferenciables para los canales.

### Resultado

Dos colores de la paleta colorblind.

## Para recordar

Puedes usar una paleta temporal mediante `with`.
