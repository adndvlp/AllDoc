---
titulo: Levene
orden: 60
busqueda:
  - levene
  - equal
  - variance
  - brown
  - forsythe
plantilla: curso
---

## Explicación

Contrasta igualdad de varianzas entre grupos independientes. Con center='median' es más robusta ante desviaciones de normalidad.

## Ejemplo [1] · Comparar dispersión de canales

```python probar
r = stats.levene(canal_a, canal_b, center='median')
print(round(r.pvalue, 4))
```

No rechazar H0 no demuestra igualdad.

### Resultado

```text
0.5146
```

## Para recordar

H0: varianzas iguales.
