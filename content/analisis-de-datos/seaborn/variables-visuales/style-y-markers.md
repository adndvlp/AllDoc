---
titulo: style y markers
orden: 40
busqueda:
  - style y markers
  - Distinguir canales por forma
plantilla: curso
---

## Explicación

`style` diferencia grupos mediante formas o estilos de línea.

## Ejemplo [1] · Distinguir canales por forma

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos", hue="canal", style="canal", markers={"Online":"o", "Tienda":"s"})
```

Cada canal tiene un símbolo propio.

### Resultado

Círculos y cuadrados además de dos colores.

## Para recordar

Puede duplicar el significado de `hue` para mejorar la accesibilidad.
