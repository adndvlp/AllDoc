---
titulo: Facetas y cuadrículas
orden: 10
busqueda:
  - Facetas y cuadrículas
  - Comparar regiones en paneles
plantilla: curso
---

## Explicación

Las facetas dividen datos en paneles según categorías para comparar patrones con la misma estructura.

## Ejemplo [1] · Comparar regiones en paneles

```python probar
sns.relplot(data=ventas, x="inversion", y="ingresos", col="region", hue="canal")
```

Cada región conserva sus observaciones.

### Resultado

Dos diagramas de dispersión.

## Para recordar

Usa `row` y `col` en funciones figure-level.
