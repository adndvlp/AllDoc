---
titulo: Ajuste robusto
orden: 60
busqueda:
  - Ajuste robusto
  - Ajustar reduciendo influencia extrema
plantilla: curso
---

## Explicación

`robust=True` usa un modelo resistente a ciertos valores extremos.

## Ejemplo [1] · Ajustar reduciendo influencia extrema

```python probar
sns.regplot(data=ventas, x="inversion", y="ingresos", robust=True, ci=None)
```

El ajuste da menos influencia a residuos grandes.

### Resultado

Recta robusta sobre las observaciones.

## Para recordar

No significa que se eliminen automáticamente los datos atípicos.
