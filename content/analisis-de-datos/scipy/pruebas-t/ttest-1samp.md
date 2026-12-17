---
titulo: t de una muestra
orden: 20
busqueda:
  - ttest_1samp
  - popmean
plantilla: curso
---

## Explicación

Contrasta la media poblacional con un valor de referencia.

## Ejemplo [1] · Comprobar si el importe medio difiere de 115

```python probar
r = stats.ttest_1samp(canal_a, popmean=115)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

El estadístico mide diferencia respecto al objetivo en errores estándar.

### Resultado

```text
0.5023 0.6308
```

## Para recordar

Una muestra frente a un objetivo.
