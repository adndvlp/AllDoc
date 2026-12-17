---
titulo: residplot
orden: 90
busqueda:
  - residplot
  - Revisar errores del ajuste
plantilla: curso
---

## Explicación

Grafica los residuos de un ajuste, es decir, valor observado menos valor ajustado.

## Ejemplo [1] · Revisar errores del ajuste

```python probar
sns.residplot(data=ventas, x="inversion", y="ingresos")
```

Se examina si los residuos se distribuyen alrededor de cero.

### Resultado

Puntos residuales y referencia horizontal en cero.

## Para recordar

Patrones sistemáticos sugieren que el modelo no captura toda la estructura.
