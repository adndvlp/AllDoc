---
titulo: Uniforme
orden: 50
busqueda:
  - uniform
  - loc
  - scale
plantilla: curso
---

## Explicación

Modelo continuo de densidad constante en un intervalo.

## Ejemplo [1] · Probabilidad de espera hasta 15 minutos

```python probar
print(stats.uniform.cdf(15, loc=10, scale=20))
```

El modelo abarca de 10 a 30 minutos.

### Resultado

```text
0.25
```

## Para recordar

El intervalo es loc hasta loc+scale.
