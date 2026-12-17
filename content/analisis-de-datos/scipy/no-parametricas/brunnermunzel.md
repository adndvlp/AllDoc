---
titulo: Brunner-Munzel
orden: 90
busqueda:
  - brunnermunzel
  - heterogeneidad
  - rangos
plantilla: curso
---

## Explicación

Contrasta si la probabilidad de que un valor de un grupo supere al otro, contando medio empate, es 0.5.

## Ejemplo [1] · Comparar orden estocástico de dos canales

```python probar
r = stats.brunnermunzel(canal_a, canal_b)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Se usa la aproximación t por defecto.

### Resultado

```text
2.2714 0.0402
```

## Para recordar

No exige varianzas o formas idénticas.
