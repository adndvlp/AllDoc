---
titulo: Regresión polinómica
orden: 30
busqueda:
  - Regresión polinómica
  - Ajustar una tendencia cuadrática
plantilla: curso
---

## Explicación

`order` indica el grado del polinomio que se ajusta.

## Ejemplo [1] · Ajustar una tendencia cuadrática

```python probar
sns.regplot(data=ventas, x="inversion", y="ingresos", order=2, ci=None)
```

El ajuste permite curvatura.

### Resultado

Curva polinómica de grado 2.

## Para recordar

Un grado mayor puede sobreajustar datos pequeños.
