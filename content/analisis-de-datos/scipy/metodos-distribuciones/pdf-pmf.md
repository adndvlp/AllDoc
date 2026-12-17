---
titulo: PDF y PMF
orden: 20
busqueda:
  - pdf
  - pmf
  - densidad
  - probabilidad
plantilla: curso
---

## Explicación

pdf devuelve densidad continua; pmf devuelve probabilidad de un valor discreto.

## Ejemplo [1] · Consultar densidad y masa

```python probar
print(round(stats.norm.pdf(0), 4))
print(stats.binom.pmf(0, n=2, p=0.5))
```

La primera salida es densidad; la segunda, probabilidad.

### Resultado

```text
0.3989
0.25
```

## Para recordar

Una densidad en un punto no es una probabilidad puntual.
