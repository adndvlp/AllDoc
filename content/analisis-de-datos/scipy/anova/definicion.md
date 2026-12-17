---
titulo: ANOVA y comparaciones posteriores
orden: 10
busqueda:
  - f_oneway
  - tukey
  - dunnett
  - anova
plantilla: curso
---

## Explicación

ANOVA compara medias de tres o más grupos. Un rechazo indica que no todas las medias son iguales, pero no identifica qué pares difieren.

## Ejemplo [1] · Contrastar tres canales

```python probar
r = stats.f_oneway(canal_a, canal_b, canal_c)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

ANOVA clásica presupone independencia, normalidad aproximada de residuos y varianzas iguales.

### Resultado

```text
8.6365 0.0018
```

## Para recordar

ANOVA global primero; comparaciones específicas después según el diseño.
