---
titulo: Chi-cuadrado de independencia
orden: 20
busqueda:
  - chi2_contingency
  - tabla
  - contingencia
plantilla: curso
---

## Explicación

Contrasta si dos variables categóricas son independientes con una tabla de conteos.

## Ejemplo [1] · Comparar conversiones A/B sin corrección de Yates

```python probar
r = stats.chi2_contingency(conversiones, correction=False)
print(round(r.pvalue, 4))
print(r.expected_freq)
```

Sin asociación se esperan 50 conversiones por grupo.

### Resultado

```text
0.0209
[[ 50. 150.]
 [ 50. 150.]]
```

## Para recordar

Revisa que los conteos esperados sean suficientes.

## Nota

La regla habitual de conteos esperados de al menos cinco es orientativa.
