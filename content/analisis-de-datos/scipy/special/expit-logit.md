---
titulo: expit y logit
orden: 20
busqueda:
  - expit
  - logit
  - sigmoid
  - odds
plantilla: curso
---

## Explicación

expit transforma log-odds en probabilidad; logit es su inversa en (0,1).

## Ejemplo [1] · Convertir probabilidad en log-odds y volver

```python probar
from scipy.special import expit, logit
z = logit(0.8)
print(round(z, 4), round(expit(z), 4))
```

Se recupera la probabilidad inicial.

### Resultado

```text
1.3863 0.8
```

## Para recordar

logit de 0 o 1 produce infinito.
