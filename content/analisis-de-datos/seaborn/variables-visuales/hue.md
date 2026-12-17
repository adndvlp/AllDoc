---
titulo: hue
orden: 20
busqueda:
  - hue
  - Colorear por canal
plantilla: curso
---

## Explicación

`hue` asigna colores a grupos o valores numéricos.

## Ejemplo [1] · Colorear por canal

```python probar
sns.scatterplot(data=ventas, x="pedidos", y="ingresos", hue="canal")
```

Los canales se distinguen sin separar gráficos.

### Resultado

Dos colores y una leyenda de canal.

## Para recordar

Una categoría produce colores discretos; un número puede producir una escala continua.
