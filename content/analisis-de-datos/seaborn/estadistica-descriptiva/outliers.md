---
titulo: Outliers
orden: 50
busqueda:
  - Outliers
  - Detectar extremos simulados
plantilla: curso
---

## Explicación

Un criterio descriptivo frecuente marca valores fuera de Q1−1.5×IQR y Q3+1.5×IQR.

## Ejemplo [1] · Detectar extremos simulados

```python probar
s = pd.concat([ventas["ingresos"], pd.Series([500])], ignore_index=True)
q1, q3 = s.quantile([.25, .75])
iqr = q3 - q1
print(s[(s < q1-1.5*iqr) | (s > q3+1.5*iqr)].tolist())
```

El cálculo usa una copia ampliada con un extremo.

### Resultado

`[500]`.

## Para recordar

No elimines valores automáticamente: investiga su origen y relevancia.
