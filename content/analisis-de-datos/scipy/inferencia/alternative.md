---
titulo: Pruebas unilaterales y bilaterales
orden: 40
busqueda:
  - alternative
  - two-sided
  - greater
  - less
plantilla: curso
---

## Explicación

alternative fija si se busca diferencia en ambas direcciones o solo en una.

## Ejemplo [1] · Evaluar si la media supera 100

```python probar
r = stats.ttest_1samp(canal_a, 100, alternative='greater')
print(round(r.pvalue, 4))
```

La hipótesis alternativa es media mayor a 100.

### Resultado

```text
0.0031
```

## Para recordar

Elige la dirección antes de observar los resultados.
