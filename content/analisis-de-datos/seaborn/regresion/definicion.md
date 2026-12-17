---
titulo: Regresión
orden: 10
busqueda:
  - Regresión
  - Estimar una tendencia lineal
plantilla: curso
---

## Explicación

Las funciones de regresión de Seaborn visualizan una relación ajustada entre variables.

## Ejemplo [1] · Estimar una tendencia lineal

```python probar
sns.regplot(data=ventas, x="inversion", y="ingresos", ci=None)
```

Ajusta una recta y conserva los puntos observados.

### Resultado

Nube de puntos y recta de tendencia.

## Para recordar

Son útiles para explorar tendencias, no sustituyen un análisis inferencial completo.
