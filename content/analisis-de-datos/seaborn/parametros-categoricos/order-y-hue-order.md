---
titulo: order y hue_order
orden: 20
busqueda:
  - order y hue_order
  - Fijar orden de regiones y canales
plantilla: curso
---

## Explicación

`order` organiza las categorías del eje; `hue_order` organiza los niveles de color.

## Ejemplo [1] · Fijar orden de regiones y canales

```python probar
sns.barplot(data=ventas, x="region", y="ingresos", hue="canal", order=["Sur", "Norte"], hue_order=["Tienda", "Online"], errorbar=None)
```

El orden del eje y de los grupos se define por separado.

### Resultado

Sur antes de Norte, Tienda antes de Online.

## Para recordar

Ambos parámetros fijan un orden explícito y reproducible.
