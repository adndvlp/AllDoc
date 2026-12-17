---
titulo: Normal
orden: 20
busqueda:
  - norm
  - gaussiana
  - loc
  - scale
plantilla: curso
---

## Explicación

Distribución continua simétrica parametrizada por media loc y desviación scale.

## Ejemplo [1] · Probabilidad de importe hasta 120

```python probar
print(round(stats.norm.cdf(120, loc=100, scale=20), 4))
```

Modelo ilustrativo con media 100 y desviación 20.

### Resultado

```text
0.8413
```

## Para recordar

scale es desviación, no varianza.
