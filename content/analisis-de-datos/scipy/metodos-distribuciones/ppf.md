---
titulo: PPF
orden: 50
busqueda:
  - ppf
  - inversa
  - cdf
  - cuantil
plantilla: curso
---

## Explicación

Devuelve un cuantil a partir de una probabilidad acumulada.

## Ejemplo [1] · Calcular límite del 95%

```python probar
print(round(stats.norm.ppf(0.95, loc=100, scale=20), 2))
```

El 95% del modelo queda por debajo.

### Resultado

```text
132.9
```

## Para recordar

La probabilidad debe estar entre 0 y 1.
