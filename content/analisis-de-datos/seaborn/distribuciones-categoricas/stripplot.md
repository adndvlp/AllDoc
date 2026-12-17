---
titulo: stripplot
orden: 50
busqueda:
  - stripplot
  - Mostrar observaciones por región
plantilla: curso
---

## Explicación

Muestra observaciones individuales y permite desplazarlas con `jitter`.

## Ejemplo [1] · Mostrar observaciones por región

```python probar
sns.stripplot(data=ventas, x="region", y="ingresos", jitter=.15, alpha=.7)
```

Se dispersan ligeramente los puntos sobre el eje categórico.

### Resultado

Ocho puntos por región.

## Para recordar

El desplazamiento lateral evita superposición; no altera la medida numérica.
