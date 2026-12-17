---
titulo: ANOVA de Welch
orden: 20
busqueda:
  - f_oneway
  - equal_var
  - "False"
plantilla: curso
---

## Explicación

Contrasta medias de varios grupos independientes sin exigir varianzas iguales.

## Ejemplo [1] · Comparar tres canales con varianzas distintas

```python probar
r = stats.f_oneway(canal_a, canal_b, canal_c, equal_var=False)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

El contraste adapta el cálculo a las varianzas de cada grupo.

### Resultado

```text
7.6657 0.0061
```

## Para recordar

equal_var=False cambia a Welch.

## Nota

Disponible desde SciPy 1.16.
