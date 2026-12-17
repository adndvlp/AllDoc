---
titulo: Bartlett
orden: 70
busqueda:
  - bartlett
  - homocedasticidad
plantilla: curso
---

## Explicación

Contrasta igualdad de varianzas y es sensible a desviaciones de normalidad.

## Ejemplo [1] · Comparar varianzas bajo normalidad

```python probar
r = stats.bartlett(canal_a.astype(float), canal_b.astype(float))
print(round(r.pvalue, 4))
```

Es una prueba diferente de comparar medias.

### Resultado

```text
0.599
```

## Para recordar

Se prefiere con normalidad razonable.
