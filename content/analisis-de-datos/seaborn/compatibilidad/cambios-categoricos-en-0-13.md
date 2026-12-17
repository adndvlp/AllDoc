---
titulo: Cambios categóricos en 0.13
orden: 40
busqueda:
  - Cambios categóricos en 0.13
  - Asignar color por categoría
plantilla: curso
---

## Explicación

La versión 0.13 introdujo cambios en color, escalas y opciones categóricas; desde 0.13.2 algunas funciones admiten weights.

## Ejemplo [1] · Asignar color por categoría

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", hue="canal", palette="colorblind", legend=False, errorbar=None)
```

El color tiene un mapeo explícito a canal.

### Resultado

Dos barras de colores diferentes sin leyenda redundante.

## Para recordar

Para asignar una paleta por categoría, define hue explícitamente.
