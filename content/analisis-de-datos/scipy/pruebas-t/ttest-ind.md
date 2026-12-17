---
titulo: t independiente de Student
orden: 30
busqueda:
  - ttest_ind
  - equal_var
  - "True"
plantilla: curso
---

## Explicación

Compara medias de dos grupos independientes suponiendo varianzas poblacionales iguales.

## Ejemplo [1] · Comparar medias de dos canales

```python probar
r = stats.ttest_ind(canal_a, canal_b, equal_var=True)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

La prueba agrupa la estimación de varianza.

### Resultado

```text
-2.1309 0.0513
```

## Para recordar

No usar para medidas antes/después de las mismas personas.
