---
titulo: Bonferroni
orden: 30
busqueda:
  - bonferroni
  - FWER
  - ajuste
plantilla: curso
---

## Explicación

Controla la probabilidad de al menos un falso positivo en una familia multiplicando p-values por el número de contrastes, con límite uno.

## Ejemplo [1] · Ajustar tres contrastes

```python probar
p = np.array([0.01, 0.04, 0.2])
print(np.minimum(p*len(p), 1))
```

Se comparan los p-values ajustados con alpha.

### Resultado

```text
[0.03 0.12 0.6 ]
```

## Para recordar

Es válido sin requerir independencia.
