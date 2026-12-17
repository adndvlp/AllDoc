---
titulo: Paletas cualitativas y accesibilidad
orden: 30
busqueda:
  - Paletas cualitativas y accesibilidad
  - Hacer distinguibles los canales
plantilla: curso
---

## Explicación

Las paletas cualitativas distinguen categorías sin indicar magnitud.

## Ejemplo [1] · Hacer distinguibles los canales

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos", hue="canal", style="canal", palette="colorblind")
```

El canal se codifica dos veces.

### Resultado

Puntos con colores y símbolos distintos.

## Para recordar

Combina color y forma para no depender únicamente de la percepción del color.
