---
titulo: Dunnett
orden: 40
busqueda:
  - dunnett
  - control
  - grupo
plantilla: curso
---

## Explicación

Compara varios tratamientos con un control compartido ajustando las comparaciones.

## Ejemplo [1] · Comparar B y C con A

```python probar
r = stats.dunnett(canal_b, canal_c, control=canal_a, rng=np.random.default_rng(42))
print(np.round(r.pvalue, 4))
```

Cada p-value corresponde a un tratamiento frente al control A.

### Resultado

```text
[0.1945 0.0009]
```

## Para recordar

Usa Dunnett si solo interesan comparaciones contra control.

## Nota

Asume muestras independientes, normalidad y varianzas iguales.
