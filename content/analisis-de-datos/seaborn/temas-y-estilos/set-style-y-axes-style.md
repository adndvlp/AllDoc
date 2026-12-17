---
titulo: set_style y axes_style
orden: 20
busqueda:
  - set_style y axes_style
  - Usar estilo temporal
plantilla: curso
---

## Explicación

`set_style` cambia la apariencia de los ejes; `axes_style` puede usarse como contexto temporal.

## Ejemplo [1] · Usar estilo temporal

```python probar
with sns.axes_style("ticks"):
    sns.scatterplot(data=ventas, x="pedidos", y="ingresos")
```

Al salir del bloque se restauran los parámetros previos.

### Resultado

Gráfico con marcas de ejes y sin cuadrícula de fondo.

## Para recordar

`whitegrid`, `darkgrid`, `white`, `dark` y `ticks` son estilos disponibles.
