---
titulo: Benjamini-Hochberg y Benjamini-Yekutieli
orden: 20
busqueda:
  - false_discovery_control
  - bh
  - by
plantilla: curso
---

## Explicación

BH controla FDR bajo independencia o ciertas dependencias positivas; BY lo hace bajo dependencias más generales, con mayor conservadurismo.

## Ejemplo [1] · Comparar dos ajustes

```python probar
p = [0.01, 0.04, 0.2]
print(np.round(stats.false_discovery_control(p, method='bh'), 4))
print(np.round(stats.false_discovery_control(p, method='by'), 4))
```

BY aumenta más los p-values ajustados.

### Resultado

```text
[0.03 0.06 0.2 ]
[0.055  0.11   0.3667]
```

## Para recordar

FDR no es probabilidad de que una hipótesis concreta sea falsa.
