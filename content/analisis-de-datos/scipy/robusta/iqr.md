---
titulo: IQR y límites de Tukey
orden: 40
busqueda:
  - iqr
  - detectar
  - atipicos
  - tukey
plantilla: curso
---

## Explicación

El rango Q3-Q1 permite definir límites exploratorios Q1-1.5 IQR y Q3+1.5 IQR.

## Ejemplo [1] · Identificar importes fuera de límites

```python probar
q1, q3 = np.percentile(ventas, [25, 75])
r = stats.iqr(ventas)
print(ventas[np.logical_or(ventas < q1-1.5*r, ventas > q3+1.5*r)])
```

Se conservan solo los importes fuera del rango.

### Resultado

```text
[220.]
```

## Para recordar

Los límites son criterios exploratorios, no pruebas de error.

## Nota

Los extremos de muestras pequeñas pueden ser legítimos.
