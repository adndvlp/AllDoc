---
titulo: IQR y outliers
orden: 40
busqueda:
  - iqr y outliers
  - detectar importes atípicos
  - pandas estadística descriptiva
plantilla: curso
---

## Explicación

El rango intercuartílico es Q3 menos Q1; una regla marca extremos fuera de 1.5 IQR.

## Ejemplo [1] · Detectar importes atípicos

```python probar
s = pd.Series([90,100,110,120,1000])
q1,q3 = s.quantile([0.25,0.75])
iqr = q3-q1
s[(s<q1-1.5*iqr) | (s>q3+1.5*iqr)]
```

Un atípico no es automáticamente un error.

### Resultado · Ver resultado en pandas 2.2.3

```text
4    1000
```

## Para recordar

Un atípico no es automáticamente un error.
