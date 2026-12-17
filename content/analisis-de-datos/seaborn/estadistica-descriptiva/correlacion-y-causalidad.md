---
titulo: Correlación y causalidad
orden: 70
busqueda:
  - Correlación y causalidad
  - Explorar asociación sin inferir causa
plantilla: curso
---

## Explicación

La correlación mide asociación; una asociación puede surgir por confusión, selección o coincidencia.

## Ejemplo [1] · Explorar asociación sin inferir causa

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos", hue="region")
```

La región permite explorar diferencias de grupos.

### Resultado

Asociación positiva visual; no prueba causal.

## Para recordar

Una recta de regresión no demuestra que X cause Y.
