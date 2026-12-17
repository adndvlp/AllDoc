---
titulo: Pruebas no paramétricas
orden: 10
busqueda:
  - mannwhitneyu
  - wilcoxon
  - kruskal
  - no
  - parametrica
plantilla: curso
---

## Explicación

Las pruebas no paramétricas no exigen una forma normal específica, pero tienen otros supuestos sobre independencia, simetría o distribución según el método.

## Ejemplo [1] · Comparar dos canales por rangos

```python probar
r = stats.mannwhitneyu(canal_a, canal_b, alternative="two-sided")
print(round(r.statistic, 3), round(r.pvalue, 4))
```

Se contrasta igualdad de distribuciones bajo H0; no es en general una prueba exclusiva de medianas.

### Resultado

```text
14.5 0.0736
```

## Para recordar

No paramétrica no significa libre de supuestos.
