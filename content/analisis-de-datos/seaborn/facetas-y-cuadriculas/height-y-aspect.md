---
titulo: height y aspect
orden: 30
busqueda:
  - height y aspect
  - Hacer paneles horizontales
plantilla: curso
---

## Explicación

`height` es la altura en pulgadas de cada panel; `aspect` es ancho dividido entre altura.

## Ejemplo [1] · Hacer paneles horizontales

```python probar
sns.displot(data=ventas, x="ingresos", col="region", height=3, aspect=1.5)
```

Cada panel mide aproximadamente 4.5 × 3 pulgadas.

### Resultado

Dos histogramas de formato horizontal.

## Para recordar

No equivalen al figsize de una figura completa.
