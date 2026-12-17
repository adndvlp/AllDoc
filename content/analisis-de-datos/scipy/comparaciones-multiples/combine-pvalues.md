---
titulo: Combinar p-values
orden: 40
busqueda:
  - combine_pvalues
  - fisher
  - stouffer
plantilla: curso
---

## Explicación

Combina evidencia de pruebas independientes sobre una hipótesis global, según los supuestos del método elegido.

## Ejemplo [1] · Combinar dos experimentos independientes

```python probar
r = stats.combine_pvalues([0.03, 0.04], method='fisher')
print(round(r.statistic, 4), round(r.pvalue, 4))
```

La combinación de Fisher presupone p-values continuos e independientes bajo H0.

### Resultado

```text
13.4509 0.0093
```

## Para recordar

No equivale a corregir comparaciones múltiples.
