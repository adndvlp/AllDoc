---
titulo: Prueba de cuantiles
orden: 100
busqueda:
  - quantile_test
  - q
  - p
  - mediana
plantilla: curso
---

## Explicación

Contrasta si un valor de referencia corresponde al cuantil poblacional indicado.

## Ejemplo [1] · Evaluar mediana de referencia 115

```python probar
r = stats.quantile_test(canal_a, q=115, p=0.5)
print(round(r.pvalue, 4))
```

H0 se refiere a la mediana poblacional, no a la media.

### Resultado

```text
1.0
```

## Para recordar

q es el valor propuesto; p es el nivel del cuantil.
