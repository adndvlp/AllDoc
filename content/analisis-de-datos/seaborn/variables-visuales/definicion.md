---
titulo: Variables visuales
orden: 10
busqueda:
  - Variables visuales
  - Diferenciar regiones
plantilla: curso
---

## Explicación

Una variable visual representa una columna mediante posición, color, tamaño o forma.

## Ejemplo [1] · Diferenciar regiones

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos", hue="region")
```

El color identifica a qué región pertenece el punto.

### Resultado

Dos colores con leyenda Norte y Sur.

## Para recordar

`hue`, `size` y `style` mapean datos; `color` y `marker` fijan propiedades.
