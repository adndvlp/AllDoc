---
titulo: regplot y ci
orden: 20
busqueda:
  - regplot y ci
  - Mostrar incertidumbre del ajuste
plantilla: curso
---

## Explicación

`regplot` muestra observaciones, ajuste y, si se solicita, intervalo de confianza mediante `ci`.

## Ejemplo [1] · Mostrar incertidumbre del ajuste

```python probar
sns.regplot(data=ventas, x="inversion", y="ingresos", ci=95, n_boot=500, seed=42)
```

El intervalo se estima por bootstrap.

### Resultado

Recta con banda de confianza del 95 %.

## Para recordar

En regresión se mantiene `ci`; no lo sustituyas por `errorbar`.
