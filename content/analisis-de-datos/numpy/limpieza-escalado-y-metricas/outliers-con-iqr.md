---
titulo: Outliers con IQR
orden: 50
busqueda:
  - Outliers con IQR
  - marcar tickets extremos.
plantilla: curso
---

## Explicación

El rango intercuartílico es Q3-Q1; una regla habitual marca valores fuera de Q1-1.5 IQR y Q3+1.5 IQR.

## Ejemplo [1] · Marcar tickets extremos

```python probar
a = np.array([100, 110, 120, 130, 140, 1000])
q1, q3 = np.percentile(a, [25, 75])
iqr = q3 - q1
print(a[(a < q1 - 1.5 * iqr) | (a > q3 + 1.5 * iqr)])
```

Un valor atípico no es automáticamente un error; investiga su causa.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1000]
```

## Para recordar

Un valor atípico no es automáticamente un error; investiga su causa.
