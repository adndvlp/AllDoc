---
titulo: Prueba exacta de Fisher
orden: 40
busqueda:
  - fisher_exact
  - conteos
  - pequeños
plantilla: curso
---

## Explicación

Contrasta asociación en una tabla 2x2 mediante probabilidades exactas bajo H0.

## Ejemplo [1] · Comparar incidencias escasas

```python probar
r = stats.fisher_exact([[1, 9], [5, 5]])
print(round(r.statistic, 4), round(r.pvalue, 4))
```

El estadístico por defecto es la odds ratio muestral para la tabla 2x2.

### Resultado

```text
0.1111 0.1409
```

## Para recordar

Útil cuando la aproximación chi-cuadrado no es adecuada.
