---
titulo: Correlación
orden: 10
busqueda:
  - pearsonr
  - spearmanr
  - kendalltau
  - correlacion
plantilla: curso
---

## Explicación

La correlación mide asociación entre variables emparejadas. Pearson mide asociación lineal y las correlaciones de rangos captan asociaciones monótonas.

## Ejemplo [1] · Medir asociación entre inversión e ingresos

```python probar
r = stats.pearsonr(publicidad, ingresos)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

El coeficiente está entre -1 y 1; la prueba clásica de Pearson supone pares independientes bajo un modelo normal bivariado.

### Resultado

```text
0.9791 0.0036
```

## Para recordar

Correlación no implica causalidad.
