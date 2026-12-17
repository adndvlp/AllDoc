---
titulo: Binomial
orden: 30
busqueda:
  - binom
  - conversiones
  - ensayos
plantilla: curso
---

## Explicación

Modela éxitos en n ensayos independientes con probabilidad p constante.

## Ejemplo [1] · Probabilidad de dos conversiones en cinco

```python probar
print(round(stats.binom.pmf(2, n=5, p=0.2), 4))
```

Se calcula la probabilidad de exactamente dos éxitos.

### Resultado

```text
0.2048
```

## Para recordar

n es número de ensayos; p es probabilidad de éxito.
