---
titulo: pointplot
orden: 50
busqueda:
  - pointplot
  - Comparar medias por región y canal
plantilla: curso
---

## Explicación

Representa estimaciones como puntos, con intervalos opcionales y líneas que facilitan comparar grupos.

## Ejemplo [1] · Comparar medias por región y canal

```python probar
sns.pointplot(data=ventas, x="region", y="ingresos", hue="canal", errorbar=None)
```

Cada punto muestra una media de grupo.

### Resultado

Norte: Online 130, Tienda 110; Sur: Online 150, Tienda 130.

## Para recordar

Las líneas entre categorías no implican continuidad numérica.
