---
titulo: Anderson-Darling
orden: 40
busqueda:
  - anderson
  - critical_values
  - significancia
plantilla: curso
---

## Explicación

Contrasta el ajuste a una distribución y da especial peso a las colas.

## Ejemplo [1] · Comparar una muestra con normal mediante Anderson-Darling

```python probar
r = stats.anderson(canal_a, dist='norm', method='interpolate')
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Con SciPy 1.17 se especifica un método que devuelve p-value.

### Resultado

```text
0.1208 0.15
```

## Para recordar

Consulta el método de salida de tu versión.

## Nota

Sin method, la API anterior devuelve valores críticos y niveles de significancia; está en transición.
