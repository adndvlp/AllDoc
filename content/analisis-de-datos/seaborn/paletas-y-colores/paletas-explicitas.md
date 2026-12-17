---
titulo: Paletas explícitas
orden: 70
busqueda:
  - Paletas explícitas
  - Fijar colores de canales
plantilla: curso
---

## Explicación

Un diccionario permite asignar un color estable a cada categoría.

## Ejemplo [1] · Fijar colores de canales

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos", hue="canal", palette={"Online":"#2878B5", "Tienda":"#E69F00"})
```

Cada canal tiene un color constante.

### Resultado

Puntos con los dos colores especificados.

## Para recordar

Mantén la asignación entre gráficos de un mismo informe.
