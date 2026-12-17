---
titulo: Hipótesis nula y alternativa
orden: 20
busqueda:
  - H0
  - H1
  - prueba
  - hipótesis
plantilla: curso
---

## Explicación

H0 es la afirmación de referencia; H1 es la alternativa que se contrasta.

## Ejemplo [1] · Contrastar una media objetivo

```python probar
r = stats.ttest_1samp(canal_a, 100)
print(round(r.pvalue, 4))
```

H0: media = 100; H1: media distinta de 100.

### Resultado

```text
0.0063
```

## Para recordar

Define H0 y H1 antes de analizar.
