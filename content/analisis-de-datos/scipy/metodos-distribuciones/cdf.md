---
titulo: CDF
orden: 30
busqueda:
  - cdf
  - acumulada
  - menor
  - igual
plantilla: curso
---

## Explicación

Calcula P(X <= x).

## Ejemplo [1] · Probabilidad de importe entre 80 y 120

```python probar
d = stats.norm(loc=100, scale=20)
print(round(d.cdf(120)-d.cdf(80), 4))
```

La resta mide el área entre ambos límites.

### Resultado

```text
0.6827
```

## Para recordar

Para un intervalo continuo resta dos CDF.
