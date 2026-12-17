---
titulo: SF
orden: 40
busqueda:
  - sf
  - cola
  - superior
  - 1-cdf
plantilla: curso
---

## Explicación

Calcula la probabilidad estrictamente superior al umbral.

## Ejemplo [1] · Probabilidad de tres o más conversiones

```python probar
print(round(stats.binom.sf(2, n=5, p=0.2), 4))
```

Para X >= 3 discreto, se usa sf(2).

### Resultado

```text
0.0579
```

## Para recordar

SF puede ser más precisa que 1-CDF en colas.
