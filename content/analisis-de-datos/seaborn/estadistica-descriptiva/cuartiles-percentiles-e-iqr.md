---
titulo: Cuartiles, percentiles e IQR
orden: 40
busqueda:
  - Cuartiles, percentiles e IQR
  - Calcular rango intercuartílico
plantilla: curso
---

## Explicación

Los cuartiles son percentiles 25, 50 y 75; IQR es Q3 menos Q1.

## Ejemplo [1] · Calcular rango intercuartílico

```python probar
q = ventas["ingresos"].quantile([.25, .5, .75])
print(q.tolist(), q.loc[.75] - q.loc[.25])
```

Se calculan los percentiles mediante pandas.

### Resultado

Q1=115, mediana=130, Q3=145; IQR=30.

## Para recordar

El IQR mide el ancho de la mitad central.
