---
titulo: Wilcoxon
orden: 30
busqueda:
  - wilcoxon
  - signed
  - rank
  - paired
plantilla: curso
---

## Explicación

Contrasta si las diferencias emparejadas tienen distribución simétrica centrada en cero.

## Ejemplo [1] · Comparar tiempos antes y después

```python probar
r = stats.wilcoxon(antes, despues)
print(round(r.statistic, 3), round(r.pvalue, 4))
```

Se utilizan rangos de diferencias no nulas.

### Resultado

```text
0.0 0.0078
```

## Para recordar

Usa pares de la misma unidad.
