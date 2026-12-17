---
titulo: Prueba de mediana
orden: 80
busqueda:
  - median_test
  - mood
  - mediana
plantilla: curso
---

## Explicación

Compara la proporción de observaciones por encima y debajo de la mediana común entre muestras independientes.

## Ejemplo [1] · Contrastar medianas entre canales

```python probar
r = stats.median_test(canal_a, canal_b)
print(round(r.statistic, 4), round(r.pvalue, 4), r.median)
```

Se construye una tabla de conteos respecto a la mediana global.

### Resultado

```text
0.25 0.6171 123.0
```

## Para recordar

Es menos sensible a extremos, pero pierde información de magnitud.
