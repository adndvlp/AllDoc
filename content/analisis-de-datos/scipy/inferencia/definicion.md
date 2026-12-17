---
titulo: Inferencia estadística
orden: 10
busqueda:
  - inferencia
  - hipótesis
  - pvalue
  - alpha
plantilla: curso
---

## Explicación

La inferencia usa muestras para estimar parámetros poblacionales o evaluar hipótesis bajo ciertos supuestos.

## Ejemplo [1] · Obtener un estadístico y un p-value

```python probar
r = stats.ttest_1samp(canal_a, popmean=100)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Se contrasta si la media poblacional es 100; la prueba t presupone observaciones independientes y, para muestras pequeñas, normalidad aproximada.

### Resultado

```text
3.8512 0.0063
```

## Para recordar

Una conclusión estadística depende del diseño y los supuestos.
